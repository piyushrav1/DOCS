import { z } from "zod";

export const PaginationMetaSchema = z.object({
  limit: z.number().int().positive(),
  offset: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>;

export const ResponseMetaSchema = z.object({
  curriculumVersion: z.string(),
  pagination: PaginationMetaSchema.optional(),
});
export type ResponseMeta = z.infer<typeof ResponseMetaSchema>;

export const DifficultyFilterSchema = z.enum([
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
  "Specialization",
]);

export const PriorityFilterSchema = z.enum(["Essential", "Recommended", "Advanced", "Optional"]);

export const PaginationQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).max(10000).default(0),
});

export const PhasesQuerySchema = PaginationQuerySchema.extend({
  stage: z.coerce.number().int().min(1).max(7).optional(),
  difficulty: DifficultyFilterSchema.optional(),
  priority: PriorityFilterSchema.optional(),
});

export const TopicsQuerySchema = PaginationQuerySchema.extend({
  phase: z
    .string()
    .regex(/^phase-\d{2}$/)
    .optional(),
  difficulty: DifficultyFilterSchema.optional(),
  priority: PriorityFilterSchema.optional(),
});

export const SubtopicsQuerySchema = PaginationQuerySchema.extend({
  topic: z
    .string()
    .regex(/^p\d{2}-t\d{2}$/)
    .optional(),
  phase: z
    .string()
    .regex(/^phase-\d{2}$/)
    .optional(),
  workType: z.string().min(1).max(40).optional(),
});

export const ProjectsQuerySchema = PaginationQuerySchema.extend({
  kind: z.enum(["CORE_MINI_PROJECT", "PORTFOLIO_PROJECT", "SPECIALIZATION_CAPSTONE"]).optional(),
  phase: z
    .string()
    .regex(/^phase-\d{2}$/)
    .optional(),
  specialization: z
    .string()
    .regex(/^spec-\d{2}$/)
    .optional(),
});

export const ResourcesQuerySchema = PaginationQuerySchema.extend({
  category: z.string().min(1).max(100).optional(),
  cost: z.string().min(1).max(50).optional(),
});

export const GraphQuerySchema = z.object({
  level: z.enum(["stage", "phase", "topic"]).default("phase"),
  phase: z
    .string()
    .regex(/^phase-\d{2}$/)
    .optional(),
  difficulty: DifficultyFilterSchema.optional(),
  priority: PriorityFilterSchema.optional(),
  includeSubtopics: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => v === "true"),
});
export type GraphQuery = z.infer<typeof GraphQuerySchema>;

export const SearchEntityTypeSchema = z.enum([
  "phase",
  "topic",
  "subtopic",
  "specialization",
  "project",
  "resource",
]);
export type SearchEntityType = z.infer<typeof SearchEntityTypeSchema>;

export const SearchQuerySchema = z.object({
  q: z.string().trim().min(1).max(120),
  type: SearchEntityTypeSchema.optional(),
  phase: z
    .string()
    .regex(/^phase-\d{2}$/)
    .optional(),
  difficulty: DifficultyFilterSchema.optional(),
  priority: PriorityFilterSchema.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).max(5000).default(0),
});
export type SearchQuery = z.infer<typeof SearchQuerySchema>;

export interface StageSummaryDto {
  stageNumber: number;
  title: string;
  phaseNumbers: number[];
  totalHours: number;
}

export interface PhaseSummaryDto {
  stableId: string;
  phaseNumber: number;
  title: string;
  stageNumber: number;
  stageTitle: string;
  difficulty: string;
  priority: string;
  estimatedHours: number;
  estimatedHoursLabel: string | null;
  prerequisitesText: string;
  dependsOnPhaseIds: string[];
  topicCount: number;
}

export interface SubtopicDto {
  stableId: string;
  topicStableId: string;
  title: string;
  workType: string;
  estimatedHours: number;
  orderIndex: number;
}

export interface TopicSummaryDto {
  stableId: string;
  phaseStableId: string;
  code: string;
  title: string;
  difficulty: string;
  priority: string;
  estimatedHours: number;
  subtopicCount: number;
  orderIndex: number;
}

export interface TopicDetailDto extends TopicSummaryDto {
  phaseTitle: string;
  description: string | null;
  learningOutcomes: string[];
  completionCriteria: string[];
  subtopics: SubtopicDto[];
  directPrerequisites: PhaseSummaryDto[];
  transitivePrerequisites: PhaseSummaryDto[];
  directSuccessors: PhaseSummaryDto[];
  transitiveSuccessors: PhaseSummaryDto[];
}

export interface PhaseDetailDto extends PhaseSummaryDto {
  parallelizableWithPhaseNumbers: number[];
  learningOutcomes: string[];
  completionCriteria: string[];
  methodology: string | null;
  resourcesSummary: string | null;
  miniProjectNotes: string | null;
  topics: TopicSummaryDto[];
  directPrerequisites: PhaseSummaryDto[];
  directSuccessors: PhaseSummaryDto[];
}

export interface StageDetailDto extends StageSummaryDto {
  phases: PhaseSummaryDto[];
}

export interface SpecializationTopicDto {
  stableId: string;
  specializationStableId: string;
  title: string;
  estimatedHours: number | null;
  orderIndex: number;
}

export interface SpecializationSummaryDto {
  stableId: string;
  trackNumber: number;
  title: string;
  stageTitle: string;
  difficulty: string;
  priority: string;
  estimatedHours: number;
  prerequisitesText: string;
  referencedCorePhaseNumbers: number[];
  topicCount: number;
}

export interface SpecializationDetailDto extends SpecializationSummaryDto {
  topics: SpecializationTopicDto[];
  resourcesSummary: string | null;
  referencedCorePhases: PhaseSummaryDto[];
}

export interface ProjectDto {
  stableId: string;
  title: string;
  kind: "CORE_MINI_PROJECT" | "PORTFOLIO_PROJECT" | "SPECIALIZATION_CAPSTONE";
  phaseStableId: string | null;
  specializationStableId: string | null;
  difficulty: string;
  estimatedHours: number | null;
  description: string | null;
  milestones: string[];
}

export interface ResourceDto {
  stableId: string;
  title: string;
  url: string;
  category: string;
  teaches: string;
  recommendedStage: string;
  cost: string;
  attribution: string;
}

export interface CurriculumOverviewDto {
  curriculumVersion: string;
  dataSource: string;
  counts: {
    phases: number;
    specializations: number;
    topics: number;
    subtopics: number;
    coreHours: number;
    projectsAndCapstones: number;
    resources: number;
  };
  stages: StageSummaryDto[];
}

export interface DependencyNodeRefDto {
  stableId: string;
  nodeType: "phase" | "topic";
  title: string;
  estimatedHours: number;
  difficulty: string;
}

export interface TopicDependenciesDto {
  topicStableId: string;
  phaseStableId: string;
  directPrerequisites: DependencyNodeRefDto[];
  transitivePrerequisites: DependencyNodeRefDto[];
}

export interface TopicSuccessorsDto {
  topicStableId: string;
  phaseStableId: string;
  directSuccessors: DependencyNodeRefDto[];
  transitiveSuccessors: DependencyNodeRefDto[];
}

export interface GraphNodeDto {
  id: string;
  type: "stage" | "phase" | "topic" | "subtopic";
  label: string;
  parentId: string | null;
  estimatedHours: number;
  estimatedHoursLabel: string | null;
  difficulty: string | null;
  priority: string | null;
  metadata: Record<string, unknown>;
}

export interface GraphEdgeDto {
  id: string;
  source: string;
  target: string;
  relationshipType:
    | "hierarchy_stage_phase"
    | "hierarchy_phase_topic"
    | "hierarchy_topic_subtopic"
    | "prerequisite_phase"
    | "prerequisite_topic";
}

export interface RoadmapGraphDto {
  level: "stage" | "phase" | "topic";
  nodes: GraphNodeDto[];
  edges: GraphEdgeDto[];
}

export interface SearchResultItemDto {
  id: string;
  type: SearchEntityType;
  title: string;
  subtitle: string | null;
  phaseStableId: string | null;
  difficulty: string | null;
  priority: string | null;
  estimatedHours: number | null;
  url: string;
}
