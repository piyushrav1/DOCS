import { z } from "zod";

export const DifficultySchema = z.enum([
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
  "Specialization",
]);
export type Difficulty = z.infer<typeof DifficultySchema>;

export const PrioritySchema = z.enum(["Essential", "Recommended", "Advanced", "Optional"]);
export type Priority = z.infer<typeof PrioritySchema>;

export const ProvenanceSchema = z.object({
  sourceFile: z.string().min(1),
  sourceHeading: z.string().nullable(),
});

export const SubtopicSchema = z.object({
  stableId: z.string().regex(/^p\d{2}-t\d{2}-s\d{2}$/),
  topicStableId: z.string().regex(/^p\d{2}-t\d{2}$/),
  title: z.string().min(1),
  workType: z.string().min(1),
  estimatedHours: z.number().nonnegative(),
  orderIndex: z.number().int().nonnegative(),
  provenance: ProvenanceSchema,
});
export type SubtopicRecord = z.infer<typeof SubtopicSchema>;

export const ExerciseRecordSchema = z.object({
  stableId: z.string().min(1),
  phaseStableId: z.string().regex(/^phase-\d{2}$/),
  topicStableId: z
    .string()
    .regex(/^p\d{2}-t\d{2}$/)
    .nullable(),
  kind: z.enum(["CONCEPT", "CODING", "DEBUG", "QUIZ"]),
  prompt: z.string().min(1),
  isAuthoritative: z.literal(true),
  provenance: ProvenanceSchema,
});
export type ExerciseRecord = z.infer<typeof ExerciseRecordSchema>;

export const TopicSchema = z.object({
  stableId: z.string().regex(/^p\d{2}-t\d{2}$/),
  phaseStableId: z.string().regex(/^phase-\d{2}$/),
  code: z.string().min(1),
  title: z.string().min(1),
  difficulty: DifficultySchema,
  priority: PrioritySchema,
  estimatedHours: z.number().nonnegative(),
  description: z.string().nullable(),
  learningOutcomes: z.array(z.string()),
  completionCriteria: z.array(z.string()),
  subtopics: z.array(SubtopicSchema),
  orderIndex: z.number().int().nonnegative(),
  provenance: ProvenanceSchema,
});
export type TopicRecord = z.infer<typeof TopicSchema>;

export const PhaseDependencyEdgeSchema = z.object({
  phaseStableId: z.string().regex(/^phase-\d{2}$/),
  dependsOnPhaseStableId: z.string().regex(/^phase-\d{2}$/),
});

export const TopicDependencyEdgeSchema = z.object({
  topicStableId: z.string().regex(/^p\d{2}-t\d{2}$/),
  dependsOnTopicStableId: z.string().regex(/^p\d{2}-t\d{2}$/),
});

export const PhaseSchema = z.object({
  stableId: z.string().regex(/^phase-\d{2}$/),
  phaseNumber: z.number().int().min(0).max(27),
  title: z.string().min(1),
  stageNumber: z.number().int().min(1).max(7),
  stageTitle: z.string().min(1),
  difficulty: DifficultySchema,
  priority: PrioritySchema,
  estimatedHours: z.number().nonnegative(),
  estimatedHoursLabel: z.string().nullable(),
  prerequisitesText: z.string().min(1),
  dependsOnPhaseIds: z.array(z.string().regex(/^phase-\d{2}$/)),
  parallelizableWithPhaseNumbers: z.array(z.number().int()),
  learningOutcomes: z.array(z.string()),
  completionCriteria: z.array(z.string()),
  methodology: z.string().nullable(),
  resourcesSummary: z.string().nullable(),
  miniProjectNotes: z.string().nullable(),
  topics: z.array(TopicSchema),
  exercises: z.array(ExerciseRecordSchema),
  provenance: ProvenanceSchema,
});
export type PhaseRecord = z.infer<typeof PhaseSchema>;

export const LearningStageSchema = z.object({
  stageNumber: z.number().int().min(1).max(7),
  title: z.string().min(1),
  phaseNumbers: z.array(z.number().int()),
  totalHours: z.number().nonnegative(),
});
export type LearningStageRecord = z.infer<typeof LearningStageSchema>;

export const SpecializationTopicRecordSchema = z.object({
  stableId: z.string().min(1),
  specializationStableId: z.string().regex(/^spec-\d{2}$/),
  title: z.string().min(1),
  estimatedHours: z.number().nonnegative().nullable(),
  sharedCorePhaseNumbers: z.array(z.number().int()),
  orderIndex: z.number().int().nonnegative(),
});

export const SpecializationSchema = z.object({
  stableId: z.string().regex(/^spec-\d{2}$/),
  trackNumber: z.number().int().min(1).max(12),
  title: z.string().min(1),
  stageTitle: z.string().min(1),
  difficulty: DifficultySchema,
  priority: PrioritySchema,
  estimatedHours: z.number().nonnegative(),
  estimatedHoursLabel: z.string().nullable(),
  prerequisitesText: z.string().min(1),
  referencedCorePhaseNumbers: z.array(z.number().int()),
  topics: z.array(SpecializationTopicRecordSchema),
  resourcesSummary: z.string().nullable(),
  provenance: ProvenanceSchema,
});
export type SpecializationRecord = z.infer<typeof SpecializationSchema>;

export const ProjectRecordSchema = z.object({
  stableId: z.string().min(1),
  title: z.string().min(1),
  kind: z.enum(["CORE_MINI_PROJECT", "PORTFOLIO_PROJECT", "SPECIALIZATION_CAPSTONE"]),
  phaseStableId: z
    .string()
    .regex(/^phase-\d{2}$/)
    .nullable(),
  specializationStableId: z
    .string()
    .regex(/^spec-\d{2}$/)
    .nullable(),
  difficulty: DifficultySchema,
  estimatedHours: z.number().nonnegative().nullable(),
  description: z.string().nullable(),
  milestones: z.array(z.string()),
  provenance: ProvenanceSchema,
});
export type ProjectRecord = z.infer<typeof ProjectRecordSchema>;

export const ResourceRecordSchema = z.object({
  stableId: z.string().min(1),
  title: z.string().min(1),
  url: z.string().url(),
  category: z.string().min(1),
  teaches: z.string().min(1),
  recommendedStage: z.string().min(1),
  cost: z.string().min(1),
  attribution: z.string().min(1),
  provenance: ProvenanceSchema,
});
export type ResourceRecord = z.infer<typeof ResourceRecordSchema>;

export const CurriculumBundleSchema = z.object({
  curriculumVersion: z.string().min(1),
  sourceFingerprintSha256: z.string().regex(/^[a-f0-9]{64}$/),
  counts: z.object({
    phases: z.number().int(),
    specializations: z.number().int(),
    topics: z.number().int(),
    subtopics: z.number().int(),
    coreHours: z.number(),
    projectsAndCapstones: z.number().int(),
    resources: z.number().int(),
  }),
  stages: z.array(LearningStageSchema),
  phases: z.array(PhaseSchema),
  phaseDependencies: z.array(PhaseDependencyEdgeSchema),
  topicDependencies: z.array(TopicDependencyEdgeSchema),
  specializations: z.array(SpecializationSchema),
  projects: z.array(ProjectRecordSchema),
  resources: z.array(ResourceRecordSchema),
});
export type CurriculumBundle = z.infer<typeof CurriculumBundleSchema>;
