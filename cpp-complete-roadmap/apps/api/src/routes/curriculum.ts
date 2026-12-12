import { Router, type Response } from "express";
import { z } from "zod";
import {
  GraphQuerySchema,
  PhasesQuerySchema,
  ProjectsQuerySchema,
  ResourcesQuerySchema,
  SearchQuerySchema,
  SubtopicsQuerySchema,
  TopicsQuerySchema,
  type PaginationMeta,
} from "@cpp-roadmap/shared";
import { ApiHttpError } from "../middleware/errorHandler.js";
import { buildOpenApiSpec } from "../openapi/spec.js";
import type { CurriculumRepository } from "../repositories/CurriculumRepository.js";

function parseOrThrow<T extends z.ZodTypeAny>(schema: T, input: unknown): z.infer<T> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const details = parsed.error.issues.map(
      (issue) => `${issue.path.join(".") || "query"}: ${issue.message}`,
    );
    throw new ApiHttpError(400, "INVALID_PARAMETERS", "Invalid request parameters.", details);
  }
  return parsed.data;
}

function sendSuccess<T>(
  res: Response,
  curriculumVersion: string,
  data: T,
  pagination?: PaginationMeta,
): void {
  res.setHeader("Cache-Control", "public, max-age=300");
  res.status(200).json({
    data,
    meta: {
      curriculumVersion,
      ...(pagination ? { pagination } : {}),
    },
  });
}

export function createCurriculumRouter(repo: CurriculumRepository): Router {
  const router = Router();
  const version = repo.getVersion();
  const openApiSpec = buildOpenApiSpec(version);

  router.get("/curriculum", (_req, res) => {
    sendSuccess(res, version, repo.getOverview());
  });

  router.get("/curriculum/stages", (_req, res) => {
    sendSuccess(res, version, repo.listStages());
  });

  router.get("/curriculum/stages/:id", (req, res) => {
    const idSchema = z.coerce.number().int().min(1).max(7);
    const stageNumber = parseOrThrow(idSchema, req.params.id);
    const stage = repo.getStageByNumber(stageNumber);
    if (!stage) {
      throw new ApiHttpError(404, "STAGE_NOT_FOUND", `Stage ${stageNumber} was not found.`);
    }
    sendSuccess(res, version, stage);
  });

  router.get("/curriculum/phases", (req, res) => {
    const query = parseOrThrow(PhasesQuerySchema, req.query);
    const result = repo.listPhases(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/curriculum/phases/:id", (req, res) => {
    const phaseId = parseOrThrow(z.string().regex(/^phase-\d{2}$/), req.params.id);
    const phase = repo.getPhaseById(phaseId);
    if (!phase) {
      throw new ApiHttpError(404, "PHASE_NOT_FOUND", `Phase "${phaseId}" was not found.`);
    }
    sendSuccess(res, version, phase);
  });

  router.get("/curriculum/topics", (req, res) => {
    const query = parseOrThrow(TopicsQuerySchema, req.query);
    const result = repo.listTopics(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/curriculum/topics/:id", (req, res) => {
    const topicId = parseOrThrow(z.string().regex(/^p\d{2}-t\d{2}$/), req.params.id);
    const topic = repo.getTopicById(topicId);
    if (!topic) {
      throw new ApiHttpError(404, "TOPIC_NOT_FOUND", `Topic "${topicId}" was not found.`);
    }
    sendSuccess(res, version, topic);
  });

  router.get("/curriculum/subtopics", (req, res) => {
    const query = parseOrThrow(SubtopicsQuerySchema, req.query);
    const result = repo.listSubtopics(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/curriculum/subtopics/:id", (req, res) => {
    const subId = parseOrThrow(z.string().regex(/^p\d{2}-t\d{2}-s\d{2}$/), req.params.id);
    const sub = repo.getSubtopicById(subId);
    if (!sub) {
      throw new ApiHttpError(404, "SUBTOPIC_NOT_FOUND", `Subtopic "${subId}" was not found.`);
    }
    sendSuccess(res, version, sub);
  });

  router.get("/curriculum/specializations", (_req, res) => {
    sendSuccess(res, version, repo.listSpecializations());
  });

  router.get("/curriculum/specializations/:id", (req, res) => {
    const specId = parseOrThrow(z.string().regex(/^spec-\d{2}$/), req.params.id);
    const spec = repo.getSpecializationById(specId);
    if (!spec) {
      throw new ApiHttpError(
        404,
        "SPECIALIZATION_NOT_FOUND",
        `Specialization "${specId}" was not found.`,
      );
    }
    sendSuccess(res, version, spec);
  });

  router.get("/curriculum/projects", (req, res) => {
    const query = parseOrThrow(ProjectsQuerySchema, req.query);
    const result = repo.listProjects(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/curriculum/projects/:id", (req, res) => {
    const projId = parseOrThrow(z.string().min(1).max(80), req.params.id);
    const proj = repo.getProjectById(projId);
    if (!proj) {
      throw new ApiHttpError(404, "PROJECT_NOT_FOUND", `Project "${projId}" was not found.`);
    }
    sendSuccess(res, version, proj);
  });

  router.get("/curriculum/resources", (req, res) => {
    const query = parseOrThrow(ResourcesQuerySchema, req.query);
    const result = repo.listResources(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/topics/:id/prerequisites", (req, res) => {
    const topicId = parseOrThrow(z.string().regex(/^p\d{2}-t\d{2}$/), req.params.id);
    const deps = repo.getTopicPrerequisites(topicId);
    if (!deps) {
      throw new ApiHttpError(404, "TOPIC_NOT_FOUND", `Topic "${topicId}" was not found.`);
    }
    sendSuccess(res, version, deps);
  });

  router.get("/topics/:id/successors", (req, res) => {
    const topicId = parseOrThrow(z.string().regex(/^p\d{2}-t\d{2}$/), req.params.id);
    const succs = repo.getTopicSuccessors(topicId);
    if (!succs) {
      throw new ApiHttpError(404, "TOPIC_NOT_FOUND", `Topic "${topicId}" was not found.`);
    }
    sendSuccess(res, version, succs);
  });

  router.get("/roadmap/graph", (req, res) => {
    const query = parseOrThrow(GraphQuerySchema, req.query);
    sendSuccess(res, version, repo.getRoadmapGraph(query));
  });

  router.get("/search", (req, res) => {
    const query = parseOrThrow(SearchQuerySchema, req.query);
    const result = repo.search(query);
    sendSuccess(res, version, result.items, {
      limit: result.limit,
      offset: result.offset,
      total: result.total,
    });
  });

  router.get("/openapi.json", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=300");
    res.status(200).json(openApiSpec);
  });

  router.get("/docs", (_req, res) => {
    const pathsHtml = Object.entries(openApiSpec.paths)
      .map(
        ([pathKey, ops]) =>
          `<li><code>GET /api/v1${pathKey}</code> — ${(ops as { get: { summary: string } }).get.summary}</li>`,
      )
      .join("");
    res.status(200).type("html").send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>C++ Complete Roadmap API Docs</title>
<style>body{font-family:system-ui,sans-serif;background:#0b0f17;color:#e2e8f0;max-width:860px;margin:2rem auto;padding:0 1rem;line-height:1.6}code{background:#1e293b;padding:0.15rem 0.4rem;border-radius:4px;color:#38bdf8}a{color:#38bdf8}</style>
</head>
<body>
<h1>C++ Complete Roadmap Public API (v${version})</h1>
<p>Machine-readable OpenAPI 3.0.3 specification: <a href="/api/v1/openapi.json">/api/v1/openapi.json</a></p>
<ul>${pathsHtml}</ul>
</body></html>`);
  });

  return router;
}
