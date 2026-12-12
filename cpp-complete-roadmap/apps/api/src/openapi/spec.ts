export function buildOpenApiSpec(curriculumVersion: string) {
  return {
    openapi: "3.0.3",
    info: {
      title: "C++ Complete Roadmap Public Curriculum API",
      version: "1.1.0",
      description:
        "Read-only REST API serving the audited C++ Complete Roadmap curriculum, dependency DAG, roadmap graph, and search.",
    },
    servers: [{ url: "/api/v1", description: `Curriculum v${curriculumVersion}` }],
    paths: {
      "/health": {
        get: {
          summary: "API health check",
          responses: { "200": { description: "Healthy service payload" } },
        },
      },
      "/curriculum": {
        get: {
          summary: "Curriculum overview and stage summaries",
          responses: { "200": { description: "CurriculumOverviewDto envelope" } },
        },
      },
      "/curriculum/stages": {
        get: {
          summary: "List all 7 learning stages",
          responses: { "200": { description: "Array of StageSummaryDto" } },
        },
      },
      "/curriculum/stages/{id}": {
        get: {
          summary: "Get stage detail by stage number (1-7)",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer", minimum: 1, maximum: 7 },
            },
          ],
          responses: {
            "200": { description: "StageDetailDto" },
            "400": { description: "Invalid stage number" },
            "404": { description: "Stage not found" },
          },
        },
      },
      "/curriculum/phases": {
        get: {
          summary: "List phases with filtering and pagination",
          parameters: [
            { name: "stage", in: "query", schema: { type: "integer", minimum: 1, maximum: 7 } },
            { name: "difficulty", in: "query", schema: { type: "string" } },
            { name: "priority", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 50 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0 } },
          ],
          responses: {
            "200": { description: "Paginated PhaseSummaryDto list" },
            "400": { description: "Invalid query" },
          },
        },
      },
      "/curriculum/phases/{id}": {
        get: {
          summary: "Get phase detail by stable ID (e.g. phase-06)",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string", pattern: "^phase-\\d{2}$" },
            },
          ],
          responses: {
            "200": { description: "PhaseDetailDto" },
            "404": { description: "Phase not found" },
          },
        },
      },
      "/curriculum/topics": {
        get: {
          summary: "List topics with filtering and pagination",
          parameters: [
            { name: "phase", in: "query", schema: { type: "string", pattern: "^phase-\\d{2}$" } },
            { name: "difficulty", in: "query", schema: { type: "string" } },
            { name: "priority", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 50 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0 } },
          ],
          responses: { "200": { description: "Paginated TopicSummaryDto list" } },
        },
      },
      "/curriculum/topics/{id}": {
        get: {
          summary: "Get topic detail by stable ID (e.g. p06-t01)",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string", pattern: "^p\\d{2}-t\\d{2}$" },
            },
          ],
          responses: {
            "200": { description: "TopicDetailDto" },
            "404": { description: "Topic not found" },
          },
        },
      },
      "/curriculum/subtopics": {
        get: {
          summary: "List subtopics with filtering and pagination",
          parameters: [
            { name: "topic", in: "query", schema: { type: "string" } },
            { name: "phase", in: "query", schema: { type: "string" } },
            { name: "workType", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 50 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0 } },
          ],
          responses: { "200": { description: "Paginated SubtopicDto list" } },
        },
      },
      "/curriculum/subtopics/{id}": {
        get: {
          summary: "Get subtopic detail by stable ID (e.g. p06-t01-s01)",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "SubtopicDto" },
            "404": { description: "Subtopic not found" },
          },
        },
      },
      "/curriculum/specializations": {
        get: {
          summary: "List all 12 specialization tracks",
          responses: { "200": { description: "Array of SpecializationSummaryDto" } },
        },
      },
      "/curriculum/specializations/{id}": {
        get: {
          summary: "Get specialization track detail (e.g. spec-01)",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string", pattern: "^spec-\\d{2}$" },
            },
          ],
          responses: {
            "200": { description: "SpecializationDetailDto" },
            "404": { description: "Specialization not found" },
          },
        },
      },
      "/curriculum/projects": {
        get: {
          summary: "List all 39 projects and capstones",
          parameters: [
            {
              name: "kind",
              in: "query",
              schema: {
                type: "string",
                enum: ["CORE_MINI_PROJECT", "PORTFOLIO_PROJECT", "SPECIALIZATION_CAPSTONE"],
              },
            },
            { name: "phase", in: "query", schema: { type: "string" } },
            { name: "specialization", in: "query", schema: { type: "string" } },
          ],
          responses: { "200": { description: "Paginated ProjectDto list" } },
        },
      },
      "/curriculum/projects/{id}": {
        get: {
          summary: "Get project detail by stable ID",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "ProjectDto" },
            "404": { description: "Project not found" },
          },
        },
      },
      "/curriculum/resources": {
        get: {
          summary: "List verified external learning resources",
          parameters: [
            { name: "category", in: "query", schema: { type: "string" } },
            { name: "cost", in: "query", schema: { type: "string" } },
          ],
          responses: { "200": { description: "Paginated ResourceDto list" } },
        },
      },
      "/topics/{id}/prerequisites": {
        get: {
          summary: "Get direct and transitive prerequisites for a topic",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "TopicDependenciesDto" },
            "404": { description: "Topic not found" },
          },
        },
      },
      "/topics/{id}/successors": {
        get: {
          summary: "Get direct and transitive successors for a topic",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "TopicSuccessorsDto" },
            "404": { description: "Topic not found" },
          },
        },
      },
      "/roadmap/graph": {
        get: {
          summary: "Get React Flow / ELK-compatible roadmap graph nodes and edges",
          parameters: [
            {
              name: "level",
              in: "query",
              schema: { type: "string", enum: ["stage", "phase", "topic"], default: "phase" },
            },
            { name: "phase", in: "query", schema: { type: "string" } },
            { name: "difficulty", in: "query", schema: { type: "string" } },
            { name: "priority", in: "query", schema: { type: "string" } },
            { name: "includeSubtopics", in: "query", schema: { type: "boolean" } },
          ],
          responses: { "200": { description: "RoadmapGraphDto" } },
        },
      },
      "/search": {
        get: {
          summary:
            "Search across phases, topics, subtopics, specializations, projects, and resources",
          parameters: [
            {
              name: "q",
              in: "query",
              required: true,
              schema: { type: "string", minLength: 1, maxLength: 120 },
            },
            { name: "type", in: "query", schema: { type: "string" } },
            { name: "phase", in: "query", schema: { type: "string" } },
            { name: "difficulty", in: "query", schema: { type: "string" } },
            { name: "priority", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 20, maximum: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0 } },
          ],
          responses: {
            "200": { description: "Paginated SearchResultItemDto list" },
            "400": { description: "Invalid search query" },
          },
        },
      },
    },
  };
}
