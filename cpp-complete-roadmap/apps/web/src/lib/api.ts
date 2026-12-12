import {
  HealthResponseSchema,
  type CurriculumOverviewDto,
  type HealthResponse,
  type PaginationMeta,
  type PhaseDetailDto,
  type PhaseSummaryDto,
  type ProjectDto,
  type ResourceDto,
  type RoadmapGraphDto,
  type SearchEntityType,
  type SearchResultItemDto,
  type SpecializationDetailDto,
  type SpecializationSummaryDto,
  type StageSummaryDto,
  type TopicDetailDto,
  type TopicSummaryDto,
} from "@cpp-roadmap/shared";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api/v1";

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

interface Envelope<T> {
  data: T;
  meta: {
    curriculumVersion: string;
    pagination?: PaginationMeta;
  };
}

async function requestJson<T>(path: string, signal?: AbortSignal): Promise<Envelope<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const errObj = (body as { error?: { code?: string; message?: string } } | null)?.error;
    throw new ApiClientError(
      response.status,
      errObj?.code ?? "API_ERROR",
      errObj?.message ?? `Request failed with status ${response.status}`,
    );
  }
  return body as Envelope<T>;
}

export const queryKeys = {
  health: ["api-health"] as const,
  overview: ["curriculum", "overview"] as const,
  stages: ["curriculum", "stages"] as const,
  phases: (params?: Record<string, string | number | undefined>) =>
    ["curriculum", "phases", params ?? {}] as const,
  phase: (id: string) => ["curriculum", "phase", id] as const,
  topics: (params?: Record<string, string | number | undefined>) =>
    ["curriculum", "topics", params ?? {}] as const,
  topic: (id: string) => ["curriculum", "topic", id] as const,
  specializations: ["curriculum", "specializations"] as const,
  specialization: (id: string) => ["curriculum", "specialization", id] as const,
  projects: (params?: Record<string, string | number | undefined>) =>
    ["curriculum", "projects", params ?? {}] as const,
  resources: (params?: Record<string, string | number | undefined>) =>
    ["curriculum", "resources", params ?? {}] as const,
  graph: (params?: Record<string, string | boolean | undefined>) =>
    ["roadmap", "graph", params ?? {}] as const,
  search: (params: { q: string; type?: string; limit?: number; offset?: number }) =>
    ["search", params] as const,
};

function toQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") {
      qs.set(k, String(v));
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export async function fetchApiHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`);
  }
  const data: unknown = await response.json();
  return HealthResponseSchema.parse(data);
}

export const curriculumApi = {
  getOverview: () => requestJson<CurriculumOverviewDto>("/curriculum"),
  getStages: () => requestJson<StageSummaryDto[]>("/curriculum/stages"),
  getPhases: (
    params: { stage?: number; difficulty?: string; priority?: string; limit?: number } = {},
  ) =>
    requestJson<PhaseSummaryDto[]>(`/curriculum/phases${toQueryString({ limit: 50, ...params })}`),
  getPhase: (id: string) =>
    requestJson<PhaseDetailDto>(`/curriculum/phases/${encodeURIComponent(id)}`),
  getTopics: (
    params: { phase?: string; difficulty?: string; priority?: string; limit?: number } = {},
  ) =>
    requestJson<TopicSummaryDto[]>(`/curriculum/topics${toQueryString({ limit: 200, ...params })}`),
  getTopic: (id: string) =>
    requestJson<TopicDetailDto>(`/curriculum/topics/${encodeURIComponent(id)}`),
  getSpecializations: () => requestJson<SpecializationSummaryDto[]>("/curriculum/specializations"),
  getSpecialization: (id: string) =>
    requestJson<SpecializationDetailDto>(`/curriculum/specializations/${encodeURIComponent(id)}`),
  getProjects: (
    params: { kind?: string; phase?: string; specialization?: string; limit?: number } = {},
  ) => requestJson<ProjectDto[]>(`/curriculum/projects${toQueryString({ limit: 100, ...params })}`),
  getResources: (params: { category?: string; cost?: string; limit?: number } = {}) =>
    requestJson<ResourceDto[]>(`/curriculum/resources${toQueryString({ limit: 100, ...params })}`),
  getRoadmapGraph: (
    params: {
      level?: "stage" | "phase" | "topic";
      phase?: string;
      difficulty?: string;
      priority?: string;
      includeSubtopics?: boolean;
    } = {},
  ) => requestJson<RoadmapGraphDto>(`/roadmap/graph${toQueryString(params)}`),
  search: (
    params: {
      q: string;
      type?: SearchEntityType;
      phase?: string;
      difficulty?: string;
      priority?: string;
      limit?: number;
      offset?: number;
    },
    signal?: AbortSignal,
  ) => requestJson<SearchResultItemDto[]>(`/search${toQueryString(params)}`, signal),
};
