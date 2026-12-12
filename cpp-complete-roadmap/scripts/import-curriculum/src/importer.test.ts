import path from "node:path";
import { fileURLToPath } from "node:url";
import type { PrismaClient } from "@prisma/client";
import { describe, expect, it, vi } from "vitest";
import { runCurriculumImport } from "./importer.js";
import { seedCurriculumBundle } from "./seed.js";
import { buildAndValidateBundle, detectDependencyCycles } from "./validate.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(currentDir, "../../..");

describe("Curriculum Importer (Gate 2)", () => {
  it("parses and validates the complete v1.1.0 curriculum with exact invariants", () => {
    const result = runCurriculumImport(repoRoot);

    expect(result.bundle.curriculumVersion).toBe("1.1.0");
    expect(result.bundle.counts.phases).toBe(28);
    expect(result.bundle.counts.specializations).toBe(12);
    expect(result.bundle.counts.topics).toBe(139);
    expect(result.bundle.counts.subtopics).toBe(327);
    expect(result.bundle.counts.coreHours).toBe(1144.0);
    expect(result.bundle.counts.projectsAndCapstones).toBe(39);
    expect(result.bundle.counts.resources).toBe(49);
    expect(result.warnings).toHaveLength(0);
  });

  it("produces byte-identical deterministic JSON across repeated runs", () => {
    const first = runCurriculumImport(repoRoot);
    const second = runCurriculumImport(repoRoot);

    expect(first.jsonSha256).toBe(second.jsonSha256);
    expect(first.bundle.sourceFingerprintSha256).toBe(second.bundle.sourceFingerprintSha256);
    expect(first.json).toBe(second.json);
  });

  it("detects dependency cycles", () => {
    const graph = new Map<string, string[]>([
      ["phase-00", []],
      ["phase-01", ["phase-02"]],
      ["phase-02", ["phase-01"]],
    ]);
    const cycles = detectDependencyCycles(graph);
    expect(cycles.length).toBeGreaterThan(0);
  });

  it("rejects duplicate IDs, negative hours, self-dependencies, and unresolved dependencies", () => {
    const base = runCurriculumImport(repoRoot).bundle;
    const mutatedPhases = structuredClone(base.phases);
    const p0 = mutatedPhases[0];
    const p1 = mutatedPhases[1];
    if (!p0 || !p1 || !p0.topics[0] || !p0.topics[1]) {
      throw new Error("Expected phase 0 and phase 1 topics");
    }
    p1.dependsOnPhaseIds = ["phase-01", "phase-99"];
    p0.topics[0].estimatedHours = -5;
    p0.topics[1].stableId = p0.topics[0].stableId;

    expect(() =>
      buildAndValidateBundle({
        sourceFingerprintSha256: base.sourceFingerprintSha256,
        phases: mutatedPhases,
        specializations: base.specializations,
        projects: base.projects,
        resources: base.resources,
      }),
    ).toThrow(/Curriculum invariant validation failed/);
  });

  it("seeds curriculum idempotently via upserts without destructive deletes", async () => {
    const { bundle, jsonSha256 } = runCurriculumImport(repoRoot);

    const makeDelegate = (countValue: number) => ({
      upsert: vi.fn().mockResolvedValue({ id: "mock-id" }),
      count: vi.fn().mockResolvedValue(countValue),
      delete: vi.fn(),
      deleteMany: vi.fn(),
    });

    const tx = {
      curriculumVersion: makeDelegate(1),
      learningStage: makeDelegate(bundle.stages.length),
      phase: makeDelegate(bundle.counts.phases),
      topic: makeDelegate(bundle.counts.topics),
      subtopic: makeDelegate(bundle.counts.subtopics),
      phaseDependency: makeDelegate(bundle.phaseDependencies.length),
      specialization: makeDelegate(bundle.counts.specializations),
      specializationTopic: makeDelegate(0),
      project: makeDelegate(bundle.counts.projectsAndCapstones),
      projectMilestone: makeDelegate(0),
      resource: makeDelegate(bundle.counts.resources),
      exercise: makeDelegate(0),
    };

    const mockPrisma = {
      $transaction: vi.fn(async (cb: (client: typeof tx) => Promise<unknown>) => cb(tx)),
    } as unknown as PrismaClient;

    const summary = await seedCurriculumBundle(mockPrisma, bundle, jsonSha256);

    expect(summary.phases).toBe(28);
    expect(summary.topics).toBe(139);
    expect(summary.subtopics).toBe(327);
    expect(summary.specializations).toBe(12);
    expect(summary.projects).toBe(39);
    expect(tx.phase.delete).not.toHaveBeenCalled();
    expect(tx.phase.deleteMany).not.toHaveBeenCalled();
    expect(tx.topic.deleteMany).not.toHaveBeenCalled();
  });
});
