import {
  CurriculumBundleSchema,
  type CurriculumBundle,
  type LearningStageRecord,
  type PhaseRecord,
  type ProjectRecord,
  type ResourceRecord,
  type SpecializationRecord,
} from "@cpp-roadmap/curriculum";
import { CURRICULUM_VERSION } from "@cpp-roadmap/shared";

export interface BuildBundleInput {
  sourceFingerprintSha256: string;
  phases: PhaseRecord[];
  specializations: SpecializationRecord[];
  projects: ProjectRecord[];
  resources: ResourceRecord[];
}

export const EXPECTED_COUNTS = {
  phases: 28,
  specializations: 12,
  topics: 139,
  subtopics: 327,
  coreHours: 1144.0,
  projectsAndCapstones: 39,
} as const;

export function detectDependencyCycles(graph: Map<string, string[]>): string[][] {
  const state = new Map<string, 0 | 1 | 2>();
  const stack: string[] = [];
  const cycles: string[][] = [];

  const visit = (node: string) => {
    const current = state.get(node) ?? 0;
    if (current === 1) {
      const idx = stack.indexOf(node);
      cycles.push(stack.slice(idx).concat(node));
      return;
    }
    if (current === 2) return;
    state.set(node, 1);
    stack.push(node);
    for (const dep of graph.get(node) ?? []) {
      visit(dep);
    }
    stack.pop();
    state.set(node, 2);
  };

  for (const node of graph.keys()) {
    if ((state.get(node) ?? 0) === 0) {
      visit(node);
    }
  }
  return cycles;
}

export function buildAndValidateBundle(input: BuildBundleInput): CurriculumBundle {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  const registerId = (id: string, context: string) => {
    if (!id) {
      errors.push(`Missing stable ID in ${context}`);
      return;
    }
    if (seenIds.has(id)) {
      errors.push(`Duplicate stable ID "${id}" in ${context}`);
      return;
    }
    seenIds.add(id);
  };

  let topicCount = 0;
  let subtopicCount = 0;
  let coreHours = 0;
  const phaseIdSet = new Set(input.phases.map((p) => p.stableId));
  const depGraph = new Map<string, string[]>();
  const phaseDependencies: CurriculumBundle["phaseDependencies"] = [];

  for (const phase of input.phases) {
    registerId(phase.stableId, phase.provenance.sourceFile);
    if (phase.estimatedHours < 0) {
      errors.push(`Negative hours on ${phase.stableId}`);
    }

    const uniqueDeps = Array.from(new Set(phase.dependsOnPhaseIds)).sort();
    depGraph.set(phase.stableId, uniqueDeps);

    for (const depId of uniqueDeps) {
      if (depId === phase.stableId) {
        errors.push(`Self-dependency on ${phase.stableId}`);
      } else if (!phaseIdSet.has(depId)) {
        errors.push(`Unresolved dependency "${depId}" in ${phase.stableId}`);
      } else {
        phaseDependencies.push({
          phaseStableId: phase.stableId,
          dependsOnPhaseStableId: depId,
        });
      }
    }

    for (const parPhaseNum of phase.parallelizableWithPhaseNumbers) {
      const parId = `phase-${String(parPhaseNum).padStart(2, "0")}`;
      const revDeps = input.phases.find((p) => p.stableId === parId)?.dependsOnPhaseIds ?? [];
      if (uniqueDeps.includes(parId) || revDeps.includes(phase.stableId)) {
        errors.push(`Contradictory parallelization between ${phase.stableId} and ${parId}`);
      }
    }

    let phaseTopicSum = 0;
    for (const topic of phase.topics) {
      topicCount += 1;
      registerId(topic.stableId, `${phase.provenance.sourceFile}#${topic.stableId}`);
      if (topic.estimatedHours < 0) {
        errors.push(`Negative hours on topic ${topic.stableId}`);
      }
      let subSum = 0;
      for (const sub of topic.subtopics) {
        subtopicCount += 1;
        registerId(sub.stableId, `${phase.provenance.sourceFile}#${sub.stableId}`);
        if (sub.estimatedHours < 0) {
          errors.push(`Negative hours on subtopic ${sub.stableId}`);
        }
        subSum += sub.estimatedHours;
      }
      if (topic.subtopics.length > 0 && Math.abs(subSum - topic.estimatedHours) > 1e-6) {
        errors.push(
          `Topic ${topic.stableId} subtopic sum (${subSum}) != topic header (${topic.estimatedHours})`,
        );
      }
      phaseTopicSum += topic.estimatedHours;
    }

    if (phase.phaseNumber !== 27) {
      if (Math.abs(phaseTopicSum - phase.estimatedHours) > 1e-6) {
        errors.push(
          `Phase ${phase.stableId} topic sum (${phaseTopicSum}) != phase total (${phase.estimatedHours})`,
        );
      }
      coreHours += phase.estimatedHours;
    }
  }

  const cycles = detectDependencyCycles(depGraph);
  if (cycles.length > 0) {
    errors.push(`Dependency cycle(s) detected: ${cycles.map((c) => c.join(" -> ")).join("; ")}`);
  }

  for (const spec of input.specializations) {
    registerId(spec.stableId, spec.provenance.sourceFile);
    if (spec.estimatedHours < 0) {
      errors.push(`Negative hours on specialization ${spec.stableId}`);
    }
  }

  for (const proj of input.projects) {
    registerId(proj.stableId, proj.provenance.sourceFile);
    if (proj.phaseStableId && !phaseIdSet.has(proj.phaseStableId)) {
      errors.push(`Invalid project phase ownership ${proj.phaseStableId} on ${proj.stableId}`);
    }
  }

  if (input.phases.length !== EXPECTED_COUNTS.phases) {
    errors.push(`Expected ${EXPECTED_COUNTS.phases} phases, got ${input.phases.length}`);
  }
  if (input.specializations.length !== EXPECTED_COUNTS.specializations) {
    errors.push(
      `Expected ${EXPECTED_COUNTS.specializations} specializations, got ${input.specializations.length}`,
    );
  }
  if (topicCount !== EXPECTED_COUNTS.topics) {
    errors.push(`Expected ${EXPECTED_COUNTS.topics} topics, got ${topicCount}`);
  }
  if (subtopicCount !== EXPECTED_COUNTS.subtopics) {
    errors.push(`Expected ${EXPECTED_COUNTS.subtopics} subtopics, got ${subtopicCount}`);
  }
  if (Math.abs(coreHours - EXPECTED_COUNTS.coreHours) > 1e-6) {
    errors.push(`Expected ${EXPECTED_COUNTS.coreHours} core hours, got ${coreHours}`);
  }
  if (input.projects.length !== EXPECTED_COUNTS.projectsAndCapstones) {
    errors.push(
      `Expected ${EXPECTED_COUNTS.projectsAndCapstones} projects/capstones, got ${input.projects.length}`,
    );
  }

  if (errors.length > 0) {
    throw new Error(`Curriculum invariant validation failed:\n - ${errors.join("\n - ")}`);
  }

  // Group 7 learning stages cleanly
  const stageMap = new Map<number, LearningStageRecord>();
  for (const phase of input.phases) {
    const existing = stageMap.get(phase.stageNumber);
    const phaseHours = phase.phaseNumber === 27 ? 0 : phase.estimatedHours;
    if (existing) {
      existing.phaseNumbers.push(phase.phaseNumber);
      existing.totalHours += phaseHours;
    } else {
      stageMap.set(phase.stageNumber, {
        stageNumber: phase.stageNumber,
        title: phase.stageTitle,
        phaseNumbers: [phase.phaseNumber],
        totalHours: phaseHours,
      });
    }
  }
  const stages = Array.from(stageMap.values()).sort((a, b) => a.stageNumber - b.stageNumber);

  const bundle: CurriculumBundle = {
    curriculumVersion: CURRICULUM_VERSION,
    sourceFingerprintSha256: input.sourceFingerprintSha256,
    counts: {
      phases: input.phases.length,
      specializations: input.specializations.length,
      topics: topicCount,
      subtopics: subtopicCount,
      coreHours,
      projectsAndCapstones: input.projects.length,
      resources: input.resources.length,
    },
    stages,
    phases: input.phases,
    phaseDependencies,
    topicDependencies: [],
    specializations: input.specializations,
    projects: input.projects,
    resources: input.resources,
  };

  return CurriculumBundleSchema.parse(bundle);
}
