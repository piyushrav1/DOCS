import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CurriculumBundleSchema,
  type CurriculumBundle,
  type PhaseRecord,
  type ProjectRecord,
  type ResourceRecord,
  type SpecializationRecord,
  type SubtopicRecord,
  type TopicRecord,
} from "@cpp-roadmap/curriculum";
import type {
  CurriculumOverviewDto,
  DependencyNodeRefDto,
  GraphEdgeDto,
  GraphNodeDto,
  GraphQuery,
  PhaseDetailDto,
  PhaseSummaryDto,
  ProjectDto,
  ResourceDto,
  RoadmapGraphDto,
  SearchQuery,
  SearchResultItemDto,
  SpecializationDetailDto,
  SpecializationSummaryDto,
  StageDetailDto,
  StageSummaryDto,
  SubtopicDto,
  TopicDependenciesDto,
  TopicDetailDto,
  TopicSuccessorsDto,
  TopicSummaryDto,
} from "@cpp-roadmap/shared";
import type {
  CurriculumRepository,
  PaginatedResult,
  PhasesFilter,
  ProjectsFilter,
  ResourcesFilter,
  SubtopicsFilter,
  TopicsFilter,
} from "./CurriculumRepository.js";

function paginate<T>(items: T[], limit: number, offset: number): PaginatedResult<T> {
  return {
    items: items.slice(offset, offset + limit),
    total: items.length,
    limit,
    offset,
  };
}

function toPhaseSummary(phase: PhaseRecord): PhaseSummaryDto {
  return {
    stableId: phase.stableId,
    phaseNumber: phase.phaseNumber,
    title: phase.title,
    stageNumber: phase.stageNumber,
    stageTitle: phase.stageTitle,
    difficulty: phase.difficulty,
    priority: phase.priority,
    estimatedHours: phase.estimatedHours,
    estimatedHoursLabel: phase.estimatedHoursLabel,
    prerequisitesText: phase.prerequisitesText,
    dependsOnPhaseIds: phase.dependsOnPhaseIds,
    topicCount: phase.topics.length,
  };
}

function toTopicSummary(topic: TopicRecord): TopicSummaryDto {
  return {
    stableId: topic.stableId,
    phaseStableId: topic.phaseStableId,
    code: topic.code,
    title: topic.title,
    difficulty: topic.difficulty,
    priority: topic.priority,
    estimatedHours: topic.estimatedHours,
    subtopicCount: topic.subtopics.length,
    orderIndex: topic.orderIndex,
  };
}

function toSubtopicDto(sub: SubtopicRecord): SubtopicDto {
  return {
    stableId: sub.stableId,
    topicStableId: sub.topicStableId,
    title: sub.title,
    workType: sub.workType,
    estimatedHours: sub.estimatedHours,
    orderIndex: sub.orderIndex,
  };
}

function toProjectDto(proj: ProjectRecord): ProjectDto {
  return {
    stableId: proj.stableId,
    title: proj.title,
    kind: proj.kind,
    phaseStableId: proj.phaseStableId,
    specializationStableId: proj.specializationStableId,
    difficulty: proj.difficulty,
    estimatedHours: proj.estimatedHours,
    description: proj.description,
    milestones: proj.milestones,
  };
}

function toResourceDto(res: ResourceRecord): ResourceDto {
  return {
    stableId: res.stableId,
    title: res.title,
    url: res.url,
    category: res.category,
    teaches: res.teaches,
    recommendedStage: res.recommendedStage,
    cost: res.cost,
    attribution: res.attribution,
  };
}

function scoreMatch(text: string, qLower: string): number {
  const lower = text.toLowerCase();
  if (lower === qLower) return 3;
  if (lower.startsWith(qLower)) return 2;
  if (lower.includes(qLower)) return 1;
  return 0;
}

export class JsonCurriculumRepository implements CurriculumRepository {
  private readonly bundle: CurriculumBundle;
  private readonly phaseById = new Map<string, PhaseRecord>();
  private readonly phaseByNumber = new Map<number, PhaseRecord>();
  private readonly topicById = new Map<string, TopicRecord>();
  private readonly subtopicById = new Map<string, SubtopicRecord & { phaseStableId: string }>();
  private readonly specById = new Map<string, SpecializationRecord>();
  private readonly projectById = new Map<string, ProjectRecord>();
  private readonly directSuccPhases = new Map<string, string[]>();
  private readonly transitivePrereqPhases = new Map<string, string[]>();
  private readonly transitiveSuccPhases = new Map<string, string[]>();

  constructor(bundle: CurriculumBundle) {
    this.bundle = bundle;

    for (const phase of bundle.phases) {
      this.phaseById.set(phase.stableId, phase);
      this.phaseByNumber.set(phase.phaseNumber, phase);
      this.directSuccPhases.set(phase.stableId, []);

      for (const topic of phase.topics) {
        this.topicById.set(topic.stableId, topic);
        for (const sub of topic.subtopics) {
          this.subtopicById.set(sub.stableId, { ...sub, phaseStableId: phase.stableId });
        }
      }
    }

    for (const edge of bundle.phaseDependencies) {
      const list = this.directSuccPhases.get(edge.dependsOnPhaseStableId);
      if (list) {
        list.push(edge.phaseStableId);
      }
    }

    for (const phase of bundle.phases) {
      this.transitivePrereqPhases.set(
        phase.stableId,
        this.collectReachable(
          phase.stableId,
          (id) => this.phaseById.get(id)?.dependsOnPhaseIds ?? [],
        ),
      );
      this.transitiveSuccPhases.set(
        phase.stableId,
        this.collectReachable(phase.stableId, (id) => this.directSuccPhases.get(id) ?? []),
      );
    }

    for (const spec of bundle.specializations) {
      this.specById.set(spec.stableId, spec);
    }
    for (const proj of bundle.projects) {
      this.projectById.set(proj.stableId, proj);
    }
  }

  static fromFile(expectedVersion: string, jsonPathOverride?: string): JsonCurriculumRepository {
    const currentDir = path.dirname(fileURLToPath(import.meta.url));
    const defaultPath = path.resolve(
      currentDir,
      `../../../../packages/curriculum/data/v${expectedVersion}.json`,
    );
    const resolvedPath = jsonPathOverride ? path.resolve(jsonPathOverride) : defaultPath;

    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`Curriculum JSON artifact not found at ${resolvedPath}`);
    }

    const raw = fs.readFileSync(resolvedPath, "utf8");
    const parsedJson: unknown = JSON.parse(raw);
    const bundle = CurriculumBundleSchema.parse(parsedJson);

    if (bundle.curriculumVersion !== expectedVersion) {
      throw new Error(
        `Curriculum version mismatch: expected ${expectedVersion}, got ${bundle.curriculumVersion}`,
      );
    }

    return new JsonCurriculumRepository(bundle);
  }

  private collectReachable(startId: string, nextFn: (id: string) => string[]): string[] {
    const visited = new Set<string>();
    const queue = [...nextFn(startId)];
    while (queue.length > 0) {
      const curr = queue.shift();
      if (!curr || visited.has(curr) || curr === startId) continue;
      visited.add(curr);
      for (const nxt of nextFn(curr)) {
        if (!visited.has(nxt)) queue.push(nxt);
      }
    }
    return Array.from(visited).sort();
  }

  private toPhaseDependencyRef(phaseId: string): DependencyNodeRefDto | null {
    const phase = this.phaseById.get(phaseId);
    if (!phase) return null;
    return {
      stableId: phase.stableId,
      nodeType: "phase",
      title: phase.title,
      estimatedHours: phase.estimatedHours,
      difficulty: phase.difficulty,
    };
  }

  getVersion(): string {
    return this.bundle.curriculumVersion;
  }

  getDataSourceName(): string {
    return "json";
  }

  getOverview(): CurriculumOverviewDto {
    return {
      curriculumVersion: this.bundle.curriculumVersion,
      dataSource: "json",
      counts: this.bundle.counts,
      stages: this.bundle.stages,
    };
  }

  listStages(): StageSummaryDto[] {
    return this.bundle.stages;
  }

  getStageByNumber(stageNumber: number): StageDetailDto | null {
    const stage = this.bundle.stages.find((s) => s.stageNumber === stageNumber);
    if (!stage) return null;
    const phases = this.bundle.phases
      .filter((p) => p.stageNumber === stageNumber)
      .map(toPhaseSummary);
    return { ...stage, phases };
  }

  listPhases(filter: PhasesFilter): PaginatedResult<PhaseSummaryDto> {
    const filtered = this.bundle.phases
      .filter((p) => (filter.stage !== undefined ? p.stageNumber === filter.stage : true))
      .filter((p) => (filter.difficulty ? p.difficulty === filter.difficulty : true))
      .filter((p) => (filter.priority ? p.priority === filter.priority : true))
      .map(toPhaseSummary);

    return paginate(filtered, filter.limit, filter.offset);
  }

  getPhaseById(stableId: string): PhaseDetailDto | null {
    const phase = this.phaseById.get(stableId);
    if (!phase) return null;

    const directPrerequisites = phase.dependsOnPhaseIds
      .map((id) => this.phaseById.get(id))
      .filter((p): p is PhaseRecord => Boolean(p))
      .map(toPhaseSummary);

    const directSuccessors = (this.directSuccPhases.get(stableId) ?? [])
      .map((id) => this.phaseById.get(id))
      .filter((p): p is PhaseRecord => Boolean(p))
      .map(toPhaseSummary);

    return {
      ...toPhaseSummary(phase),
      parallelizableWithPhaseNumbers: phase.parallelizableWithPhaseNumbers,
      learningOutcomes: phase.learningOutcomes,
      completionCriteria: phase.completionCriteria,
      methodology: phase.methodology,
      resourcesSummary: phase.resourcesSummary,
      miniProjectNotes: phase.miniProjectNotes,
      topics: phase.topics.map(toTopicSummary),
      directPrerequisites,
      directSuccessors,
    };
  }

  listTopics(filter: TopicsFilter): PaginatedResult<TopicSummaryDto> {
    const allTopics = this.bundle.phases.flatMap((p) => p.topics);
    const filtered = allTopics
      .filter((t) => (filter.phase ? t.phaseStableId === filter.phase : true))
      .filter((t) => (filter.difficulty ? t.difficulty === filter.difficulty : true))
      .filter((t) => (filter.priority ? t.priority === filter.priority : true))
      .map(toTopicSummary);

    return paginate(filtered, filter.limit, filter.offset);
  }

  getTopicById(stableId: string): TopicDetailDto | null {
    const topic = this.topicById.get(stableId);
    if (!topic) return null;
    const phase = this.phaseById.get(topic.phaseStableId);
    if (!phase) return null;

    const directPrereqIds = phase.dependsOnPhaseIds;
    const allPrereqIds = this.transitivePrereqPhases.get(phase.stableId) ?? [];
    const transitiveOnlyPrereqIds = allPrereqIds.filter((id) => !directPrereqIds.includes(id));

    const directSuccIds = this.directSuccPhases.get(phase.stableId) ?? [];
    const allSuccIds = this.transitiveSuccPhases.get(phase.stableId) ?? [];
    const transitiveOnlySuccIds = allSuccIds.filter((id) => !directSuccIds.includes(id));

    const mapPhases = (ids: string[]) =>
      ids
        .map((id) => this.phaseById.get(id))
        .filter((p): p is PhaseRecord => Boolean(p))
        .map(toPhaseSummary);

    return {
      ...toTopicSummary(topic),
      phaseTitle: phase.title,
      description: topic.description,
      learningOutcomes: topic.learningOutcomes,
      completionCriteria: topic.completionCriteria,
      subtopics: topic.subtopics.map(toSubtopicDto),
      directPrerequisites: mapPhases(directPrereqIds),
      transitivePrerequisites: mapPhases(transitiveOnlyPrereqIds),
      directSuccessors: mapPhases(directSuccIds),
      transitiveSuccessors: mapPhases(transitiveOnlySuccIds),
    };
  }

  listSubtopics(filter: SubtopicsFilter): PaginatedResult<SubtopicDto> {
    const allSubs = this.bundle.phases.flatMap((p) =>
      p.topics.flatMap((t) => t.subtopics.map((s) => ({ ...s, phaseStableId: p.stableId }))),
    );
    const filtered = allSubs
      .filter((s) => (filter.topic ? s.topicStableId === filter.topic : true))
      .filter((s) => (filter.phase ? s.phaseStableId === filter.phase : true))
      .filter((s) =>
        filter.workType ? s.workType.toLowerCase() === filter.workType.toLowerCase() : true,
      )
      .map(toSubtopicDto);

    return paginate(filtered, filter.limit, filter.offset);
  }

  getSubtopicById(stableId: string): (SubtopicDto & { phaseStableId: string }) | null {
    const sub = this.subtopicById.get(stableId);
    if (!sub) return null;
    return {
      ...toSubtopicDto(sub),
      phaseStableId: sub.phaseStableId,
    };
  }

  listSpecializations(): SpecializationSummaryDto[] {
    return this.bundle.specializations.map((spec) => ({
      stableId: spec.stableId,
      trackNumber: spec.trackNumber,
      title: spec.title,
      stageTitle: spec.stageTitle,
      difficulty: spec.difficulty,
      priority: spec.priority,
      estimatedHours: spec.estimatedHours,
      prerequisitesText: spec.prerequisitesText,
      referencedCorePhaseNumbers: spec.referencedCorePhaseNumbers,
      topicCount: spec.topics.length,
    }));
  }

  getSpecializationById(stableId: string): SpecializationDetailDto | null {
    const spec = this.specById.get(stableId);
    if (!spec) return null;

    const referencedCorePhases = spec.referencedCorePhaseNumbers
      .map((num) => this.phaseByNumber.get(num))
      .filter((p): p is PhaseRecord => Boolean(p))
      .map(toPhaseSummary);

    return {
      stableId: spec.stableId,
      trackNumber: spec.trackNumber,
      title: spec.title,
      stageTitle: spec.stageTitle,
      difficulty: spec.difficulty,
      priority: spec.priority,
      estimatedHours: spec.estimatedHours,
      prerequisitesText: spec.prerequisitesText,
      referencedCorePhaseNumbers: spec.referencedCorePhaseNumbers,
      topicCount: spec.topics.length,
      topics: spec.topics.map((t) => ({
        stableId: t.stableId,
        specializationStableId: t.specializationStableId,
        title: t.title,
        estimatedHours: t.estimatedHours,
        orderIndex: t.orderIndex,
      })),
      resourcesSummary: spec.resourcesSummary,
      referencedCorePhases,
    };
  }

  listProjects(filter: ProjectsFilter): PaginatedResult<ProjectDto> {
    const filtered = this.bundle.projects
      .filter((p) => (filter.kind ? p.kind === filter.kind : true))
      .filter((p) => (filter.phase ? p.phaseStableId === filter.phase : true))
      .filter((p) =>
        filter.specialization ? p.specializationStableId === filter.specialization : true,
      )
      .map(toProjectDto);

    return paginate(filtered, filter.limit, filter.offset);
  }

  getProjectById(stableId: string): ProjectDto | null {
    const proj = this.projectById.get(stableId);
    return proj ? toProjectDto(proj) : null;
  }

  listResources(filter: ResourcesFilter): PaginatedResult<ResourceDto> {
    const filtered = this.bundle.resources
      .filter((r) =>
        filter.category ? r.category.toLowerCase().includes(filter.category.toLowerCase()) : true,
      )
      .filter((r) =>
        filter.cost ? r.cost.toLowerCase().includes(filter.cost.toLowerCase()) : true,
      )
      .map(toResourceDto);

    return paginate(filtered, filter.limit, filter.offset);
  }

  getTopicPrerequisites(stableId: string): TopicDependenciesDto | null {
    const topic = this.topicById.get(stableId);
    if (!topic) return null;
    const phase = this.phaseById.get(topic.phaseStableId);
    if (!phase) return null;

    const directIds = phase.dependsOnPhaseIds;
    const allIds = this.transitivePrereqPhases.get(phase.stableId) ?? [];
    const transitiveOnlyIds = allIds.filter((id) => !directIds.includes(id));

    return {
      topicStableId: topic.stableId,
      phaseStableId: phase.stableId,
      directPrerequisites: directIds
        .map((id) => this.toPhaseDependencyRef(id))
        .filter((d): d is DependencyNodeRefDto => Boolean(d)),
      transitivePrerequisites: transitiveOnlyIds
        .map((id) => this.toPhaseDependencyRef(id))
        .filter((d): d is DependencyNodeRefDto => Boolean(d)),
    };
  }

  getTopicSuccessors(stableId: string): TopicSuccessorsDto | null {
    const topic = this.topicById.get(stableId);
    if (!topic) return null;
    const phase = this.phaseById.get(topic.phaseStableId);
    if (!phase) return null;

    const directIds = this.directSuccPhases.get(phase.stableId) ?? [];
    const allIds = this.transitiveSuccPhases.get(phase.stableId) ?? [];
    const transitiveOnlyIds = allIds.filter((id) => !directIds.includes(id));

    return {
      topicStableId: topic.stableId,
      phaseStableId: phase.stableId,
      directSuccessors: directIds
        .map((id) => this.toPhaseDependencyRef(id))
        .filter((d): d is DependencyNodeRefDto => Boolean(d)),
      transitiveSuccessors: transitiveOnlyIds
        .map((id) => this.toPhaseDependencyRef(id))
        .filter((d): d is DependencyNodeRefDto => Boolean(d)),
    };
  }

  getRoadmapGraph(query: GraphQuery): RoadmapGraphDto {
    const nodes: GraphNodeDto[] = [];
    const edges: GraphEdgeDto[] = [];

    const filteredPhases = this.bundle.phases
      .filter((p) => (query.phase ? p.stableId === query.phase : true))
      .filter((p) => (query.difficulty ? p.difficulty === query.difficulty : true))
      .filter((p) => (query.priority ? p.priority === query.priority : true));

    const includedStageNums = new Set(filteredPhases.map((p) => p.stageNumber));

    for (const stage of this.bundle.stages) {
      if (query.level !== "stage" && !includedStageNums.has(stage.stageNumber)) {
        continue;
      }
      nodes.push({
        id: `stage-${stage.stageNumber}`,
        type: "stage",
        label: stage.title,
        parentId: null,
        estimatedHours: stage.totalHours,
        estimatedHoursLabel: null,
        difficulty: null,
        priority: null,
        metadata: {
          stageNumber: stage.stageNumber,
          phaseNumbers: stage.phaseNumbers,
        },
      });
    }

    if (query.level !== "stage") {
      for (const phase of filteredPhases) {
        const stageId = `stage-${phase.stageNumber}`;
        nodes.push({
          id: phase.stableId,
          type: "phase",
          label: `Phase ${phase.phaseNumber}: ${phase.title}`,
          parentId: stageId,
          estimatedHours: phase.estimatedHours,
          estimatedHoursLabel: phase.estimatedHoursLabel,
          difficulty: phase.difficulty,
          priority: phase.priority,
          metadata: {
            phaseNumber: phase.phaseNumber,
            topicCount: phase.topics.length,
          },
        });
        edges.push({
          id: `edge:hier:${stageId}->${phase.stableId}`,
          source: stageId,
          target: phase.stableId,
          relationshipType: "hierarchy_stage_phase",
        });

        if (query.level === "topic") {
          for (const topic of phase.topics) {
            nodes.push({
              id: topic.stableId,
              type: "topic",
              label: `${topic.code} ${topic.title}`,
              parentId: phase.stableId,
              estimatedHours: topic.estimatedHours,
              estimatedHoursLabel: null,
              difficulty: topic.difficulty,
              priority: topic.priority,
              metadata: {
                code: topic.code,
                subtopicCount: topic.subtopics.length,
              },
            });
            edges.push({
              id: `edge:hier:${phase.stableId}->${topic.stableId}`,
              source: phase.stableId,
              target: topic.stableId,
              relationshipType: "hierarchy_phase_topic",
            });

            if (query.includeSubtopics) {
              for (const sub of topic.subtopics) {
                nodes.push({
                  id: sub.stableId,
                  type: "subtopic",
                  label: sub.title,
                  parentId: topic.stableId,
                  estimatedHours: sub.estimatedHours,
                  estimatedHoursLabel: null,
                  difficulty: topic.difficulty,
                  priority: topic.priority,
                  metadata: {
                    workType: sub.workType,
                  },
                });
                edges.push({
                  id: `edge:hier:${topic.stableId}->${sub.stableId}`,
                  source: topic.stableId,
                  target: sub.stableId,
                  relationshipType: "hierarchy_topic_subtopic",
                });
              }
            }
          }
        }
      }

      const nodeIds = new Set(nodes.map((n) => n.id));
      for (const depEdge of this.bundle.phaseDependencies) {
        if (nodeIds.has(depEdge.dependsOnPhaseStableId) && nodeIds.has(depEdge.phaseStableId)) {
          edges.push({
            id: `edge:prereq:${depEdge.dependsOnPhaseStableId}->${depEdge.phaseStableId}`,
            source: depEdge.dependsOnPhaseStableId,
            target: depEdge.phaseStableId,
            relationshipType: "prerequisite_phase",
          });
        }
      }
      for (const topicEdge of this.bundle.topicDependencies) {
        if (nodeIds.has(topicEdge.dependsOnTopicStableId) && nodeIds.has(topicEdge.topicStableId)) {
          edges.push({
            id: `edge:prereq-topic:${topicEdge.dependsOnTopicStableId}->${topicEdge.topicStableId}`,
            source: topicEdge.dependsOnTopicStableId,
            target: topicEdge.topicStableId,
            relationshipType: "prerequisite_topic",
          });
        }
      }
    }

    return {
      level: query.level,
      nodes,
      edges,
    };
  }

  search(query: SearchQuery): PaginatedResult<SearchResultItemDto> {
    const qLower = query.q.toLowerCase();
    const scored: Array<{ score: number; item: SearchResultItemDto }> = [];

    const includeType = (t: SearchResultItemDto["type"]) => !query.type || query.type === t;

    if (includeType("phase")) {
      for (const phase of this.bundle.phases) {
        if (query.phase && phase.stableId !== query.phase) continue;
        if (query.difficulty && phase.difficulty !== query.difficulty) continue;
        if (query.priority && phase.priority !== query.priority) continue;

        const s = Math.max(scoreMatch(phase.title, qLower), scoreMatch(phase.stableId, qLower));
        if (s > 0) {
          scored.push({
            score: s,
            item: {
              id: phase.stableId,
              type: "phase",
              title: `Phase ${phase.phaseNumber}: ${phase.title}`,
              subtitle: phase.stageTitle,
              phaseStableId: phase.stableId,
              difficulty: phase.difficulty,
              priority: phase.priority,
              estimatedHours: phase.estimatedHours,
              url: `/curriculum?phase=${phase.stableId}`,
            },
          });
        }
      }
    }

    if (includeType("topic")) {
      for (const phase of this.bundle.phases) {
        if (query.phase && phase.stableId !== query.phase) continue;
        for (const topic of phase.topics) {
          if (query.difficulty && topic.difficulty !== query.difficulty) continue;
          if (query.priority && topic.priority !== query.priority) continue;

          const s = Math.max(
            scoreMatch(topic.title, qLower),
            scoreMatch(topic.stableId, qLower),
            scoreMatch(topic.description ?? "", qLower),
          );
          if (s > 0) {
            scored.push({
              score: s,
              item: {
                id: topic.stableId,
                type: "topic",
                title: `${topic.code} ${topic.title}`,
                subtitle: `Phase ${phase.phaseNumber}: ${phase.title}`,
                phaseStableId: phase.stableId,
                difficulty: topic.difficulty,
                priority: topic.priority,
                estimatedHours: topic.estimatedHours,
                url: `/topics/${topic.stableId}`,
              },
            });
          }
        }
      }
    }

    if (includeType("subtopic")) {
      for (const phase of this.bundle.phases) {
        if (query.phase && phase.stableId !== query.phase) continue;
        for (const topic of phase.topics) {
          if (query.difficulty && topic.difficulty !== query.difficulty) continue;
          if (query.priority && topic.priority !== query.priority) continue;
          for (const sub of topic.subtopics) {
            const s = Math.max(scoreMatch(sub.title, qLower), scoreMatch(sub.stableId, qLower));
            if (s > 0) {
              scored.push({
                score: s,
                item: {
                  id: sub.stableId,
                  type: "subtopic",
                  title: sub.title,
                  subtitle: `${topic.code} ${topic.title}`,
                  phaseStableId: phase.stableId,
                  difficulty: topic.difficulty,
                  priority: topic.priority,
                  estimatedHours: sub.estimatedHours,
                  url: `/topics/${topic.stableId}#${sub.stableId}`,
                },
              });
            }
          }
        }
      }
    }

    if (includeType("specialization") && !query.phase) {
      for (const spec of this.bundle.specializations) {
        if (query.difficulty && spec.difficulty !== query.difficulty) continue;
        if (query.priority && spec.priority !== query.priority) continue;

        const s = Math.max(scoreMatch(spec.title, qLower), scoreMatch(spec.stableId, qLower));
        if (s > 0) {
          scored.push({
            score: s,
            item: {
              id: spec.stableId,
              type: "specialization",
              title: `Track ${spec.trackNumber}: ${spec.title}`,
              subtitle: spec.stageTitle,
              phaseStableId: null,
              difficulty: spec.difficulty,
              priority: spec.priority,
              estimatedHours: spec.estimatedHours,
              url: `/specializations/${spec.stableId}`,
            },
          });
        }
      }
    }

    if (includeType("project")) {
      for (const proj of this.bundle.projects) {
        if (query.phase && proj.phaseStableId !== query.phase) continue;
        if (query.difficulty && proj.difficulty !== query.difficulty) continue;

        const s = Math.max(
          scoreMatch(proj.title, qLower),
          scoreMatch(proj.description ?? "", qLower),
        );
        if (s > 0) {
          scored.push({
            score: s,
            item: {
              id: proj.stableId,
              type: "project",
              title: proj.title,
              subtitle: proj.kind,
              phaseStableId: proj.phaseStableId,
              difficulty: proj.difficulty,
              priority: null,
              estimatedHours: proj.estimatedHours,
              url: `/projects?id=${proj.stableId}`,
            },
          });
        }
      }
    }

    if (includeType("resource") && !query.phase && !query.difficulty && !query.priority) {
      for (const res of this.bundle.resources) {
        const s = Math.max(scoreMatch(res.title, qLower), scoreMatch(res.teaches, qLower));
        if (s > 0) {
          scored.push({
            score: s,
            item: {
              id: res.stableId,
              type: "resource",
              title: res.title,
              subtitle: res.category,
              phaseStableId: null,
              difficulty: null,
              priority: null,
              estimatedHours: null,
              url: res.url,
            },
          });
        }
      }
    }

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.id.localeCompare(b.item.id);
    });

    return paginate(
      scored.map((entry) => entry.item),
      query.limit,
      query.offset,
    );
  }
}
