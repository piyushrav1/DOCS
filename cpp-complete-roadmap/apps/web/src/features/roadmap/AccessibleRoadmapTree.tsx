import { useQueries } from "@tanstack/react-query";
import { ChevronDown, ChevronRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { PhaseSummaryDto, StageSummaryDto } from "@cpp-roadmap/shared";
import { DifficultyBadge, PriorityBadge } from "../../components/ui/Badges";
import { curriculumApi, queryKeys } from "../../lib/api";

export function AccessibleRoadmapTree({
  stages,
  phases,
}: {
  stages: StageSummaryDto[];
  phases: PhaseSummaryDto[];
}) {
  const [openStages, setOpenStages] = useState<number[]>(stages.map((s) => s.stageNumber));
  const [openPhases, setOpenPhases] = useState<string[]>([]);

  const phaseQueries = useQueries({
    queries: openPhases.map((phaseId) => ({
      queryKey: queryKeys.phase(phaseId),
      queryFn: () => curriculumApi.getPhase(phaseId),
    })),
  });

  const phaseDetailById = new Map(
    phaseQueries
      .map((q) => q.data?.data)
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => [p.stableId, p]),
  );

  const toggleStage = (num: number) => {
    setOpenStages((prev) => (prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]));
  };

  const togglePhase = (id: string) => {
    setOpenPhases((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  return (
    <div aria-label="Accessible roadmap tree" className="space-y-3">
      {stages.map((stage) => {
        const isStageOpen = openStages.includes(stage.stageNumber);
        const stagePhases = phases.filter((p) => p.stageNumber === stage.stageNumber);
        if (stagePhases.length === 0) return null;

        return (
          <section
            key={stage.stageNumber}
            className="rounded-lg border border-slate-800 bg-[#111827]"
          >
            <button
              type="button"
              aria-expanded={isStageOpen}
              onClick={() => toggleStage(stage.stageNumber)}
              className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-[#172033]/60"
            >
              <div className="flex items-center gap-2">
                {isStageOpen ? (
                  <ChevronDown className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                <h2 className="text-sm font-semibold text-white">{stage.title}</h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {stagePhases.length} phases · {stage.totalHours}h
              </span>
            </button>

            {isStageOpen && (
              <ul className="divide-y divide-slate-800/80 border-t border-slate-800">
                {stagePhases.map((phase) => {
                  const isPhaseOpen = openPhases.includes(phase.stableId);
                  const detail = phaseDetailById.get(phase.stableId);
                  return (
                    <li key={phase.stableId} className="px-4 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          aria-expanded={isPhaseOpen}
                          onClick={() => togglePhase(phase.stableId)}
                          className="flex items-center gap-2 text-left text-sm font-medium text-slate-100 hover:text-cyan-300"
                        >
                          {isPhaseOpen ? (
                            <ChevronDown className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                          )}
                          <span>
                            Phase {phase.phaseNumber}: {phase.title}
                          </span>
                        </button>
                        <div className="flex flex-wrap items-center gap-2">
                          <DifficultyBadge difficulty={phase.difficulty} />
                          <PriorityBadge priority={phase.priority} />
                          <span className="font-mono text-xs text-slate-400">
                            {phase.estimatedHoursLabel ?? `${phase.estimatedHours}h`}
                          </span>
                        </div>
                      </div>

                      {phase.dependsOnPhaseIds.length > 0 && (
                        <div className="mt-1.5 pl-6 text-xs text-slate-400">
                          Prerequisites: {phase.dependsOnPhaseIds.join(", ")}
                        </div>
                      )}

                      {isPhaseOpen && (
                        <div className="mt-3 pl-6">
                          {!detail ? (
                            <p className="text-xs text-slate-400">Loading topics...</p>
                          ) : detail.topics.length === 0 ? (
                            <p className="text-xs text-slate-400">
                              Overview phase — see Specializations directory.
                            </p>
                          ) : (
                            <ul className="space-y-1.5">
                              {detail.topics.map((topic) => (
                                <li
                                  key={topic.stableId}
                                  className="flex items-center justify-between rounded border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs"
                                >
                                  <Link
                                    to={`/topics/${topic.stableId}`}
                                    className="inline-flex items-center gap-1.5 font-medium text-cyan-300 hover:text-cyan-200"
                                  >
                                    <span>
                                      {topic.code} {topic.title}
                                    </span>
                                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                  </Link>
                                  <span className="font-mono text-slate-400">
                                    {topic.subtopicCount} subtopics · {topic.estimatedHours}h
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
