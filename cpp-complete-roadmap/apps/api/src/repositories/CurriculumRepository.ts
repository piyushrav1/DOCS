import type {
  CurriculumOverviewDto,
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

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface PhasesFilter {
  stage?: number;
  difficulty?: string;
  priority?: string;
  limit: number;
  offset: number;
}

export interface TopicsFilter {
  phase?: string;
  difficulty?: string;
  priority?: string;
  limit: number;
  offset: number;
}

export interface SubtopicsFilter {
  topic?: string;
  phase?: string;
  workType?: string;
  limit: number;
  offset: number;
}

export interface ProjectsFilter {
  kind?: "CORE_MINI_PROJECT" | "PORTFOLIO_PROJECT" | "SPECIALIZATION_CAPSTONE";
  phase?: string;
  specialization?: string;
  limit: number;
  offset: number;
}

export interface ResourcesFilter {
  category?: string;
  cost?: string;
  limit: number;
  offset: number;
}

export interface CurriculumRepository {
  getVersion(): string;
  getDataSourceName(): string;
  getOverview(): CurriculumOverviewDto;
  listStages(): StageSummaryDto[];
  getStageByNumber(stageNumber: number): StageDetailDto | null;
  listPhases(filter: PhasesFilter): PaginatedResult<PhaseSummaryDto>;
  getPhaseById(stableId: string): PhaseDetailDto | null;
  listTopics(filter: TopicsFilter): PaginatedResult<TopicSummaryDto>;
  getTopicById(stableId: string): TopicDetailDto | null;
  listSubtopics(filter: SubtopicsFilter): PaginatedResult<SubtopicDto>;
  getSubtopicById(stableId: string): (SubtopicDto & { phaseStableId: string }) | null;
  listSpecializations(): SpecializationSummaryDto[];
  getSpecializationById(stableId: string): SpecializationDetailDto | null;
  listProjects(filter: ProjectsFilter): PaginatedResult<ProjectDto>;
  getProjectById(stableId: string): ProjectDto | null;
  listResources(filter: ResourcesFilter): PaginatedResult<ResourceDto>;
  getTopicPrerequisites(stableId: string): TopicDependenciesDto | null;
  getTopicSuccessors(stableId: string): TopicSuccessorsDto | null;
  getRoadmapGraph(query: GraphQuery): RoadmapGraphDto;
  search(query: SearchQuery): PaginatedResult<SearchResultItemDto>;
}
