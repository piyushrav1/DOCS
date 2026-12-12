import { PrismaClient } from "@prisma/client";
import type { CurriculumBundle } from "@cpp-roadmap/curriculum";

export interface SeedVerificationResult {
  version: string;
  stages: number;
  phases: number;
  topics: number;
  subtopics: number;
  phaseDependencies: number;
  specializations: number;
  projects: number;
  resources: number;
}

export async function seedCurriculumBundle(
  prisma: PrismaClient,
  bundle: CurriculumBundle,
  jsonChecksum: string,
): Promise<SeedVerificationResult> {
  return prisma.$transaction(
    async (tx) => {
      const versionRecord = await tx.curriculumVersion.upsert({
        where: { version: bundle.curriculumVersion },
        create: {
          version: bundle.curriculumVersion,
          sourceFingerprint: bundle.sourceFingerprintSha256,
          jsonChecksum,
          isActive: true,
        },
        update: {
          sourceFingerprint: bundle.sourceFingerprintSha256,
          jsonChecksum,
          isActive: true,
        },
      });

      const versionId = versionRecord.id;
      const stageIdByNum = new Map<number, string>();

      for (const stage of bundle.stages) {
        const upserted = await tx.learningStage.upsert({
          where: { versionId_stageNumber: { versionId, stageNumber: stage.stageNumber } },
          create: {
            versionId,
            stageNumber: stage.stageNumber,
            title: stage.title,
            totalHours: stage.totalHours,
          },
          update: {
            title: stage.title,
            totalHours: stage.totalHours,
          },
        });
        stageIdByNum.set(stage.stageNumber, upserted.id);
      }

      const phaseIdByStable = new Map<string, string>();
      const topicIdByStable = new Map<string, string>();

      for (const phase of bundle.phases) {
        const stageId = stageIdByNum.get(phase.stageNumber);
        if (!stageId) {
          throw new Error(`Missing LearningStage for stageNumber=${phase.stageNumber}`);
        }
        const upsertedPhase = await tx.phase.upsert({
          where: { versionId_stableId: { versionId, stableId: phase.stableId } },
          create: {
            versionId,
            stageId,
            stableId: phase.stableId,
            phaseNumber: phase.phaseNumber,
            title: phase.title,
            difficulty: phase.difficulty,
            priority: phase.priority,
            estimatedHours: phase.estimatedHours,
            prerequisitesText: phase.prerequisitesText,
            learningOutcomes: phase.learningOutcomes,
            completionCriteria: phase.completionCriteria,
            methodology: phase.methodology,
            resourcesSummary: phase.resourcesSummary,
            miniProjectNotes: phase.miniProjectNotes,
            sourceFile: phase.provenance.sourceFile,
            sourceHeading: phase.provenance.sourceHeading,
          },
          update: {
            stageId,
            phaseNumber: phase.phaseNumber,
            title: phase.title,
            difficulty: phase.difficulty,
            priority: phase.priority,
            estimatedHours: phase.estimatedHours,
            prerequisitesText: phase.prerequisitesText,
            learningOutcomes: phase.learningOutcomes,
            completionCriteria: phase.completionCriteria,
            methodology: phase.methodology,
            resourcesSummary: phase.resourcesSummary,
            miniProjectNotes: phase.miniProjectNotes,
            sourceFile: phase.provenance.sourceFile,
            sourceHeading: phase.provenance.sourceHeading,
          },
        });
        phaseIdByStable.set(phase.stableId, upsertedPhase.id);

        for (const topic of phase.topics) {
          const upsertedTopic = await tx.topic.upsert({
            where: { versionId_stableId: { versionId, stableId: topic.stableId } },
            create: {
              versionId,
              phaseId: upsertedPhase.id,
              stableId: topic.stableId,
              code: topic.code,
              title: topic.title,
              difficulty: topic.difficulty,
              priority: topic.priority,
              estimatedHours: topic.estimatedHours,
              description: topic.description,
              learningOutcomes: topic.learningOutcomes,
              completionCriteria: topic.completionCriteria,
              orderIndex: topic.orderIndex,
              sourceFile: topic.provenance.sourceFile,
              sourceHeading: topic.provenance.sourceHeading,
            },
            update: {
              phaseId: upsertedPhase.id,
              code: topic.code,
              title: topic.title,
              difficulty: topic.difficulty,
              priority: topic.priority,
              estimatedHours: topic.estimatedHours,
              description: topic.description,
              learningOutcomes: topic.learningOutcomes,
              completionCriteria: topic.completionCriteria,
              orderIndex: topic.orderIndex,
              sourceFile: topic.provenance.sourceFile,
              sourceHeading: topic.provenance.sourceHeading,
            },
          });
          topicIdByStable.set(topic.stableId, upsertedTopic.id);

          for (const sub of topic.subtopics) {
            await tx.subtopic.upsert({
              where: { versionId_stableId: { versionId, stableId: sub.stableId } },
              create: {
                versionId,
                topicId: upsertedTopic.id,
                stableId: sub.stableId,
                title: sub.title,
                workType: sub.workType,
                estimatedHours: sub.estimatedHours,
                orderIndex: sub.orderIndex,
                sourceFile: sub.provenance.sourceFile,
                sourceHeading: sub.provenance.sourceHeading,
              },
              update: {
                topicId: upsertedTopic.id,
                title: sub.title,
                workType: sub.workType,
                estimatedHours: sub.estimatedHours,
                orderIndex: sub.orderIndex,
                sourceFile: sub.provenance.sourceFile,
                sourceHeading: sub.provenance.sourceHeading,
              },
            });
          }
        }

        for (const exercise of phase.exercises) {
          await tx.exercise.upsert({
            where: { versionId_stableId: { versionId, stableId: exercise.stableId } },
            create: {
              versionId,
              phaseId: upsertedPhase.id,
              topicId: exercise.topicStableId
                ? (topicIdByStable.get(exercise.topicStableId) ?? null)
                : null,
              stableId: exercise.stableId,
              kind: exercise.kind,
              prompt: exercise.prompt,
              isAuthoritative: exercise.isAuthoritative,
              sourceFile: exercise.provenance.sourceFile,
              sourceHeading: exercise.provenance.sourceHeading,
            },
            update: {
              phaseId: upsertedPhase.id,
              kind: exercise.kind,
              prompt: exercise.prompt,
              isAuthoritative: exercise.isAuthoritative,
              sourceFile: exercise.provenance.sourceFile,
              sourceHeading: exercise.provenance.sourceHeading,
            },
          });
        }
      }

      for (const edge of bundle.phaseDependencies) {
        const phaseId = phaseIdByStable.get(edge.phaseStableId);
        const dependsOnPhaseId = phaseIdByStable.get(edge.dependsOnPhaseStableId);
        if (!phaseId || !dependsOnPhaseId) {
          throw new Error(
            `Missing phase dependency edge ${edge.phaseStableId} -> ${edge.dependsOnPhaseStableId}`,
          );
        }
        await tx.phaseDependency.upsert({
          where: {
            versionId_phaseId_dependsOnPhaseId: { versionId, phaseId, dependsOnPhaseId },
          },
          create: { versionId, phaseId, dependsOnPhaseId },
          update: {},
        });
      }

      const specIdByStable = new Map<string, string>();
      for (const spec of bundle.specializations) {
        const upsertedSpec = await tx.specialization.upsert({
          where: { versionId_stableId: { versionId, stableId: spec.stableId } },
          create: {
            versionId,
            stableId: spec.stableId,
            trackNumber: spec.trackNumber,
            title: spec.title,
            stageTitle: spec.stageTitle,
            difficulty: spec.difficulty,
            priority: spec.priority,
            estimatedHours: spec.estimatedHours,
            prerequisitesText: spec.prerequisitesText,
            referencedPhases: spec.referencedCorePhaseNumbers,
            resourcesSummary: spec.resourcesSummary,
            sourceFile: spec.provenance.sourceFile,
            sourceHeading: spec.provenance.sourceHeading,
          },
          update: {
            trackNumber: spec.trackNumber,
            title: spec.title,
            stageTitle: spec.stageTitle,
            difficulty: spec.difficulty,
            priority: spec.priority,
            estimatedHours: spec.estimatedHours,
            prerequisitesText: spec.prerequisitesText,
            referencedPhases: spec.referencedCorePhaseNumbers,
            resourcesSummary: spec.resourcesSummary,
            sourceFile: spec.provenance.sourceFile,
            sourceHeading: spec.provenance.sourceHeading,
          },
        });
        specIdByStable.set(spec.stableId, upsertedSpec.id);

        for (const st of spec.topics) {
          await tx.specializationTopic.upsert({
            where: { versionId_stableId: { versionId, stableId: st.stableId } },
            create: {
              versionId,
              specializationId: upsertedSpec.id,
              stableId: st.stableId,
              title: st.title,
              estimatedHours: st.estimatedHours,
              orderIndex: st.orderIndex,
            },
            update: {
              specializationId: upsertedSpec.id,
              title: st.title,
              estimatedHours: st.estimatedHours,
              orderIndex: st.orderIndex,
            },
          });
        }
      }

      for (const proj of bundle.projects) {
        const upsertedProj = await tx.project.upsert({
          where: { versionId_stableId: { versionId, stableId: proj.stableId } },
          create: {
            versionId,
            phaseId: proj.phaseStableId ? (phaseIdByStable.get(proj.phaseStableId) ?? null) : null,
            specializationId: proj.specializationStableId
              ? (specIdByStable.get(proj.specializationStableId) ?? null)
              : null,
            stableId: proj.stableId,
            title: proj.title,
            kind: proj.kind,
            difficulty: proj.difficulty,
            estimatedHours: proj.estimatedHours,
            description: proj.description,
            sourceFile: proj.provenance.sourceFile,
            sourceHeading: proj.provenance.sourceHeading,
          },
          update: {
            title: proj.title,
            kind: proj.kind,
            difficulty: proj.difficulty,
            estimatedHours: proj.estimatedHours,
            description: proj.description,
            sourceFile: proj.provenance.sourceFile,
            sourceHeading: proj.provenance.sourceHeading,
          },
        });

        for (let idx = 0; idx < proj.milestones.length; idx += 1) {
          const milestoneTitle = proj.milestones[idx] ?? "";
          await tx.projectMilestone.upsert({
            where: { projectId_orderIndex: { projectId: upsertedProj.id, orderIndex: idx } },
            create: {
              projectId: upsertedProj.id,
              title: milestoneTitle,
              orderIndex: idx,
            },
            update: {
              title: milestoneTitle,
            },
          });
        }
      }

      for (const res of bundle.resources) {
        await tx.resource.upsert({
          where: { versionId_stableId: { versionId, stableId: res.stableId } },
          create: {
            versionId,
            stableId: res.stableId,
            title: res.title,
            url: res.url,
            category: res.category,
            teaches: res.teaches,
            recommendedStage: res.recommendedStage,
            cost: res.cost,
            attribution: res.attribution,
            sourceFile: res.provenance.sourceFile,
            sourceHeading: res.provenance.sourceHeading,
          },
          update: {
            title: res.title,
            url: res.url,
            category: res.category,
            teaches: res.teaches,
            recommendedStage: res.recommendedStage,
            cost: res.cost,
            attribution: res.attribution,
            sourceFile: res.provenance.sourceFile,
            sourceHeading: res.provenance.sourceHeading,
          },
        });
      }

      const [
        stages,
        phases,
        topics,
        subtopics,
        phaseDependencies,
        specializations,
        projects,
        resources,
      ] = await Promise.all([
        tx.learningStage.count({ where: { versionId } }),
        tx.phase.count({ where: { versionId } }),
        tx.topic.count({ where: { versionId } }),
        tx.subtopic.count({ where: { versionId } }),
        tx.phaseDependency.count({ where: { versionId } }),
        tx.specialization.count({ where: { versionId } }),
        tx.project.count({ where: { versionId } }),
        tx.resource.count({ where: { versionId } }),
      ]);

      if (
        phases !== bundle.counts.phases ||
        topics !== bundle.counts.topics ||
        subtopics !== bundle.counts.subtopics ||
        specializations !== bundle.counts.specializations ||
        projects !== bundle.counts.projectsAndCapstones
      ) {
        throw new Error("Post-seed verification counts do not match curriculum bundle.");
      }

      return {
        version: bundle.curriculumVersion,
        stages,
        phases,
        topics,
        subtopics,
        phaseDependencies,
        specializations,
        projects,
        resources,
      };
    },
    { timeout: 60_000 },
  );
}
