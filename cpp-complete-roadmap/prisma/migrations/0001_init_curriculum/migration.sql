-- CreateTable
CREATE TABLE "CurriculumVersion" (
    "id" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "sourceFingerprint" TEXT NOT NULL,
    "jsonChecksum" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "importedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CurriculumVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LearningStage" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "stageNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "totalHours" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "LearningStage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Phase" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "stageId" TEXT NOT NULL,
    "stableId" TEXT NOT NULL,
    "phaseNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION NOT NULL,
    "prerequisitesText" TEXT NOT NULL,
    "learningOutcomes" TEXT[],
    "completionCriteria" TEXT[],
    "methodology" TEXT,
    "resourcesSummary" TEXT,
    "miniProjectNotes" TEXT,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Phase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Topic" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "phaseId" TEXT NOT NULL,
    "stableId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "learningOutcomes" TEXT[],
    "completionCriteria" TEXT[],
    "orderIndex" INTEGER NOT NULL,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subtopic" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "stableId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "workType" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION NOT NULL,
    "orderIndex" INTEGER NOT NULL,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Subtopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PhaseDependency" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "phaseId" TEXT NOT NULL,
    "dependsOnPhaseId" TEXT NOT NULL,

    CONSTRAINT "PhaseDependency_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "PhaseDependency_no_self_dep_check" CHECK ("phaseId" <> "dependsOnPhaseId")
);

-- CreateTable
CREATE TABLE "TopicDependency" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "dependsOnTopicId" TEXT NOT NULL,

    CONSTRAINT "TopicDependency_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "TopicDependency_no_self_dep_check" CHECK ("topicId" <> "dependsOnTopicId")
);

-- CreateTable
CREATE TABLE "Specialization" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "stableId" TEXT NOT NULL,
    "trackNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "stageTitle" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION NOT NULL,
    "prerequisitesText" TEXT NOT NULL,
    "referencedPhases" INTEGER[],
    "resourcesSummary" TEXT,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Specialization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpecializationTopic" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "specializationId" TEXT NOT NULL,
    "sharedTopicId" TEXT,
    "stableId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION,
    "orderIndex" INTEGER NOT NULL,

    CONSTRAINT "SpecializationTopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Resource" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "stableId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "teaches" TEXT NOT NULL,
    "recommendedStage" TEXT NOT NULL,
    "cost" TEXT NOT NULL,
    "attribution" TEXT NOT NULL,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Exercise" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "phaseId" TEXT NOT NULL,
    "topicId" TEXT,
    "stableId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "isAuthoritative" BOOLEAN NOT NULL DEFAULT true,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Exercise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "phaseId" TEXT,
    "specializationId" TEXT,
    "stableId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "estimatedHours" DOUBLE PRECISION,
    "description" TEXT,
    "sourceFile" TEXT NOT NULL,
    "sourceHeading" TEXT,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectMilestone" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL,

    CONSTRAINT "ProjectMilestone_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumVersion_version_key" ON "CurriculumVersion"("version");

-- CreateIndex
CREATE INDEX "LearningStage_versionId_idx" ON "LearningStage"("versionId");
CREATE UNIQUE INDEX "LearningStage_versionId_stageNumber_key" ON "LearningStage"("versionId", "stageNumber");

-- CreateIndex
CREATE INDEX "Phase_versionId_idx" ON "Phase"("versionId");
CREATE INDEX "Phase_stageId_idx" ON "Phase"("stageId");
CREATE UNIQUE INDEX "Phase_versionId_stableId_key" ON "Phase"("versionId", "stableId");
CREATE UNIQUE INDEX "Phase_versionId_phaseNumber_key" ON "Phase"("versionId", "phaseNumber");

-- CreateIndex
CREATE INDEX "Topic_versionId_idx" ON "Topic"("versionId");
CREATE INDEX "Topic_phaseId_idx" ON "Topic"("phaseId");
CREATE UNIQUE INDEX "Topic_versionId_stableId_key" ON "Topic"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "Subtopic_versionId_idx" ON "Subtopic"("versionId");
CREATE INDEX "Subtopic_topicId_idx" ON "Subtopic"("topicId");
CREATE UNIQUE INDEX "Subtopic_versionId_stableId_key" ON "Subtopic"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "PhaseDependency_phaseId_idx" ON "PhaseDependency"("phaseId");
CREATE INDEX "PhaseDependency_dependsOnPhaseId_idx" ON "PhaseDependency"("dependsOnPhaseId");
CREATE UNIQUE INDEX "PhaseDependency_versionId_phaseId_dependsOnPhaseId_key" ON "PhaseDependency"("versionId", "phaseId", "dependsOnPhaseId");

-- CreateIndex
CREATE INDEX "TopicDependency_topicId_idx" ON "TopicDependency"("topicId");
CREATE INDEX "TopicDependency_dependsOnTopicId_idx" ON "TopicDependency"("dependsOnTopicId");
CREATE UNIQUE INDEX "TopicDependency_versionId_topicId_dependsOnTopicId_key" ON "TopicDependency"("versionId", "topicId", "dependsOnTopicId");

-- CreateIndex
CREATE INDEX "Specialization_versionId_idx" ON "Specialization"("versionId");
CREATE UNIQUE INDEX "Specialization_versionId_stableId_key" ON "Specialization"("versionId", "stableId");
CREATE UNIQUE INDEX "Specialization_versionId_trackNumber_key" ON "Specialization"("versionId", "trackNumber");

-- CreateIndex
CREATE INDEX "SpecializationTopic_specializationId_idx" ON "SpecializationTopic"("specializationId");
CREATE UNIQUE INDEX "SpecializationTopic_versionId_stableId_key" ON "SpecializationTopic"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "Resource_versionId_idx" ON "Resource"("versionId");
CREATE INDEX "Resource_category_idx" ON "Resource"("category");
CREATE UNIQUE INDEX "Resource_versionId_stableId_key" ON "Resource"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "Exercise_phaseId_idx" ON "Exercise"("phaseId");
CREATE INDEX "Exercise_topicId_idx" ON "Exercise"("topicId");
CREATE UNIQUE INDEX "Exercise_versionId_stableId_key" ON "Exercise"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "Project_versionId_idx" ON "Project"("versionId");
CREATE INDEX "Project_phaseId_idx" ON "Project"("phaseId");
CREATE INDEX "Project_specializationId_idx" ON "Project"("specializationId");
CREATE UNIQUE INDEX "Project_versionId_stableId_key" ON "Project"("versionId", "stableId");

-- CreateIndex
CREATE INDEX "ProjectMilestone_projectId_idx" ON "ProjectMilestone"("projectId");
CREATE UNIQUE INDEX "ProjectMilestone_projectId_orderIndex_key" ON "ProjectMilestone"("projectId", "orderIndex");

-- AddForeignKey
ALTER TABLE "LearningStage" ADD CONSTRAINT "LearningStage_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Phase" ADD CONSTRAINT "Phase_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Phase" ADD CONSTRAINT "Phase_stageId_fkey" FOREIGN KEY ("stageId") REFERENCES "LearningStage"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Topic" ADD CONSTRAINT "Topic_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Topic" ADD CONSTRAINT "Topic_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "Phase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Subtopic" ADD CONSTRAINT "Subtopic_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Subtopic" ADD CONSTRAINT "Subtopic_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "PhaseDependency" ADD CONSTRAINT "PhaseDependency_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "PhaseDependency" ADD CONSTRAINT "PhaseDependency_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "Phase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "PhaseDependency" ADD CONSTRAINT "PhaseDependency_dependsOnPhaseId_fkey" FOREIGN KEY ("dependsOnPhaseId") REFERENCES "Phase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "TopicDependency" ADD CONSTRAINT "TopicDependency_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "TopicDependency" ADD CONSTRAINT "TopicDependency_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "TopicDependency" ADD CONSTRAINT "TopicDependency_dependsOnTopicId_fkey" FOREIGN KEY ("dependsOnTopicId") REFERENCES "Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Specialization" ADD CONSTRAINT "Specialization_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SpecializationTopic" ADD CONSTRAINT "SpecializationTopic_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SpecializationTopic" ADD CONSTRAINT "SpecializationTopic_specializationId_fkey" FOREIGN KEY ("specializationId") REFERENCES "Specialization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SpecializationTopic" ADD CONSTRAINT "SpecializationTopic_sharedTopicId_fkey" FOREIGN KEY ("sharedTopicId") REFERENCES "Topic"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Resource" ADD CONSTRAINT "Resource_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "Phase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Project" ADD CONSTRAINT "Project_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Project" ADD CONSTRAINT "Project_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "Phase"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Project" ADD CONSTRAINT "Project_specializationId_fkey" FOREIGN KEY ("specializationId") REFERENCES "Specialization"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ProjectMilestone" ADD CONSTRAINT "ProjectMilestone_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

