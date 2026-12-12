import request from "supertest";
import { describe, expect, it } from "vitest";
import type { CurriculumBundle } from "@cpp-roadmap/curriculum";
import type { RoadmapGraphDto } from "@cpp-roadmap/shared";
import { createApp } from "./app.js";
import { loadEnv } from "./config/env.js";
import { JsonCurriculumRepository } from "./repositories/JsonCurriculumRepository.js";
import { createLogger } from "./utils/logger.js";

describe("Public Curriculum API (Gate 3)", () => {
  const env = loadEnv({ NODE_ENV: "test", LOG_LEVEL: "error" });
  const repository = JsonCurriculumRepository.fromFile("1.1.0");
  const app = createApp(env, createLogger("error"), repository);

  it("exposes exact v1.1.0 curriculum counts on GET /api/v1/curriculum", async () => {
    const res = await request(app).get("/api/v1/curriculum");

    expect(res.status).toBe(200);
    expect(res.headers["cache-control"]).toContain("max-age=300");
    expect(res.body.meta.curriculumVersion).toBe("1.1.0");
    expect(res.body.data.counts).toEqual({
      phases: 28,
      specializations: 12,
      topics: 139,
      subtopics: 327,
      coreHours: 1144,
      projectsAndCapstones: 39,
      resources: 49,
    });
  });

  it("lists and retrieves stages, phases, topics, and subtopics without internal paths", async () => {
    const stagesRes = await request(app).get("/api/v1/curriculum/stages");
    expect(stagesRes.status).toBe(200);
    expect(stagesRes.body.data).toHaveLength(7);

    const stageRes = await request(app).get("/api/v1/curriculum/stages/2");
    expect(stageRes.status).toBe(200);
    expect(stageRes.body.data.phases.length).toBeGreaterThan(0);

    const phasesRes = await request(app).get("/api/v1/curriculum/phases?limit=100");
    expect(phasesRes.status).toBe(200);
    expect(phasesRes.body.data).toHaveLength(28);
    expect(phasesRes.body.meta.pagination.total).toBe(28);

    const phaseRes = await request(app).get("/api/v1/curriculum/phases/phase-06");
    expect(phaseRes.status).toBe(200);
    expect(phaseRes.body.data.stableId).toBe("phase-06");
    expect(phaseRes.body.data.sourceFile).toBeUndefined();

    const topicsRes = await request(app).get("/api/v1/curriculum/topics?limit=200");
    expect(topicsRes.status).toBe(200);
    expect(topicsRes.body.data).toHaveLength(139);

    const topicRes = await request(app).get("/api/v1/curriculum/topics/p06-t01");
    expect(topicRes.status).toBe(200);
    expect(topicRes.body.data.stableId).toBe("p06-t01");
    expect(topicRes.body.data.subtopics.length).toBeGreaterThan(0);

    const subtopicsRes = await request(app).get("/api/v1/curriculum/subtopics?limit=50&offset=0");
    expect(subtopicsRes.status).toBe(200);
    expect(subtopicsRes.body.meta.pagination.total).toBe(327);

    const subRes = await request(app).get("/api/v1/curriculum/subtopics/p00-t01-s01");
    expect(subRes.status).toBe(200);
    expect(subRes.body.data.stableId).toBe("p00-t01-s01");
  });

  it("lists all 12 specializations, 39 projects, and 49 resources", async () => {
    const specsRes = await request(app).get("/api/v1/curriculum/specializations");
    expect(specsRes.status).toBe(200);
    expect(specsRes.body.data).toHaveLength(12);

    const specRes = await request(app).get("/api/v1/curriculum/specializations/spec-01");
    expect(specRes.status).toBe(200);
    expect(specRes.body.data.title).toBe("Systems Programming");

    const projRes = await request(app).get("/api/v1/curriculum/projects?limit=100");
    expect(projRes.status).toBe(200);
    expect(projRes.body.data).toHaveLength(39);

    const firstProjId = projRes.body.data[0].stableId as string;
    const projDetail = await request(app).get(`/api/v1/curriculum/projects/${firstProjId}`);
    expect(projDetail.status).toBe(200);

    const resourcesRes = await request(app).get("/api/v1/curriculum/resources?limit=100");
    expect(resourcesRes.status).toBe(200);
    expect(resourcesRes.body.data).toHaveLength(49);
  });

  it("resolves direct and transitive prerequisites and successors for topics", async () => {
    const prereqRes = await request(app).get("/api/v1/topics/p06-t01/prerequisites");
    expect(prereqRes.status).toBe(200);
    expect(prereqRes.body.data.phaseStableId).toBe("phase-06");
    expect(prereqRes.body.data.directPrerequisites.length).toBeGreaterThan(0);
    expect(prereqRes.body.data.transitivePrerequisites.length).toBeGreaterThan(0);

    const succRes = await request(app).get("/api/v1/topics/p00-t01/successors");
    expect(succRes.status).toBe(200);
    expect(succRes.body.data.directSuccessors.length).toBeGreaterThan(0);
    expect(succRes.body.data.transitiveSuccessors.length).toBeGreaterThan(0);
  });

  it("returns valid, deterministic roadmap graphs without orphan edges", async () => {
    const phaseGraphRes = await request(app).get("/api/v1/roadmap/graph?level=phase");
    expect(phaseGraphRes.status).toBe(200);

    const graph = phaseGraphRes.body.data as RoadmapGraphDto;
    const nodeIds = new Set(graph.nodes.map((n) => n.id));
    const edgeIds = new Set(graph.edges.map((e) => e.id));

    expect(nodeIds.size).toBe(graph.nodes.length);
    expect(edgeIds.size).toBe(graph.edges.length);
    expect(graph.nodes.filter((n) => n.type === "phase")).toHaveLength(28);

    for (const edge of graph.edges) {
      expect(nodeIds.has(edge.source)).toBe(true);
      expect(nodeIds.has(edge.target)).toBe(true);
      expect(edge.source).not.toBe(edge.target);
    }

    const topicSubgraphRes = await request(app).get(
      "/api/v1/roadmap/graph?level=topic&phase=phase-06&includeSubtopics=true",
    );
    expect(topicSubgraphRes.status).toBe(200);
    const subGraph = topicSubgraphRes.body.data as RoadmapGraphDto;
    const subNodeIds = new Set(subGraph.nodes.map((n) => n.id));
    for (const edge of subGraph.edges) {
      expect(subNodeIds.has(edge.source)).toBe(true);
      expect(subNodeIds.has(edge.target)).toBe(true);
    }

    // Verify prerequisite_topic edge emission when topicDependencies exist in a bundle
    const bundleWithTopicDep = structuredClone(
      (repository as unknown as { bundle: CurriculumBundle }).bundle,
    );
    bundleWithTopicDep.topicDependencies.push({
      topicStableId: "p06-t02",
      dependsOnTopicStableId: "p06-t01",
    });
    const repoWithTopicDep = new JsonCurriculumRepository(bundleWithTopicDep);
    const topicDepGraph = repoWithTopicDep.getRoadmapGraph({
      level: "topic",
      phase: "phase-06",
      includeSubtopics: false,
    });
    expect(
      topicDepGraph.edges.some(
        (e) =>
          e.relationshipType === "prerequisite_topic" &&
          e.source === "p06-t01" &&
          e.target === "p06-t02",
      ),
    ).toBe(true);
  });

  it("supports search and filtering with validation and pagination", async () => {
    const searchRes = await request(app).get("/api/v1/search?q=pointers&limit=10");
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.length).toBeGreaterThan(0);
    expect(searchRes.body.meta.pagination.limit).toBe(10);

    const badSearch = await request(app).get("/api/v1/search?q=&limit=999");
    expect(badSearch.status).toBe(400);
    expect(badSearch.body.error.code).toBe("INVALID_PARAMETERS");
  });

  it("serves OpenAPI spec and enforces security & error contracts", async () => {
    const openApiRes = await request(app).get("/api/v1/openapi.json");
    expect(openApiRes.status).toBe(200);
    expect(openApiRes.body.openapi).toBe("3.0.3");
    expect(openApiRes.headers["x-content-type-options"]).toBe("nosniff");

    const docsRes = await request(app).get("/api/v1/docs");
    expect(docsRes.status).toBe(200);

    const notFoundTopic = await request(app).get("/api/v1/curriculum/topics/p99-t99");
    expect(notFoundTopic.status).toBe(404);
    expect(notFoundTopic.body.error.code).toBe("TOPIC_NOT_FOUND");

    const badPhaseId = await request(app).get("/api/v1/curriculum/phases/invalid-id");
    expect(badPhaseId.status).toBe(400);
    expect(badPhaseId.body.error.code).toBe("INVALID_PARAMETERS");

    const postAttempt = await request(app).post("/api/v1/curriculum").send({});
    expect(postAttempt.status).toBe(404);
  });
});
