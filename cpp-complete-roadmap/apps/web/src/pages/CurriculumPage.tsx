import { useQueries, useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Breadcrumbs,
  DifficultyBadge,
  EmptyPanel,
  ErrorPanel,
  LoadingPanel,
  PriorityBadge,
} from "../components/ui/Badges";
import { curriculumApi, queryKeys } from "../lib/api";

export function CurriculumPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const stageFilter = searchParams.get("stage") ?? "";
  const phaseParam = searchParams.get("phase") ?? "";
  const difficultyFilter = searchParams.get("difficulty") ?? "";
  const priorityFilter = searchParams.get("priority") ?? "";
  const [textFilter, setTextFilter] = useState("");
  const [expandedPhases, setExpandedPhases] = useState<string[]>(phaseParam ? [phaseParam] : []);
  const [expandedTopics, setExpandedTopics] = useState<string[]>([]);

  useEffect(() => {
    if (phaseParam && !expandedPhases.includes(phaseParam)) {
      setExpandedPhases((prev) => [...prev, phaseParam]);
    }
  }, [phaseParam, expandedPhases]);

  const overviewQuery = useQuery({
    queryKey: queryKeys.overview,
    queryFn: curriculumApi.getOverview,
  });

  const phasesQuery = useQuery({
    queryKey: queryKeys.phases({
      stage: stageFilter || undefined,
      difficulty: difficultyFilter || undefined,
      priority: priorityFilter || undefined,
    }),
    queryFn: () =>
      curriculumApi.getPhases({
        stage: stageFilter ? Number(stageFilter) : undefined,
        difficulty: difficultyFilter || undefined,
        priority: priorityFilter || undefined,
        limit: 50,
      }),
  });

  const phaseDetailQueries = useQueries({
    queries: expandedPhases.map((id) => ({
      queryKey: queryKeys.phase(id),
      queryFn: () => curriculumApi.getPhase(id),
    })),
  });

  const topicDetailQueries = useQueries({
    queries: expandedTopics.map((id) => ({
      queryKey: queryKeys.topic(id),
      queryFn: () => curriculumApi.getTopic(id),
    })),
  });

  const phaseDetailMap = useMemo(() => {
    const map = new Map<string, NonNullable<(typeof phaseDetailQueries)[number]["data"]>["data"]>();
    for (const q of phaseDetailQueries) {
      if (q.data?.data) map.set(q.data.data.stableId, q.data.data);
    }
    return map;
  }, [phaseDetailQueries]);

  const topicDetailMap = useMemo(() => {
    const map = new Map<string, NonNullable<(typeof topicDetailQueries)[number]["data"]>["data"]>();
    for (const q of topicDetailQueries) {
      if (q.data?.data) map.set(q.data.data.stableId, q.data.data);
    }
    return map;
  }, [topicDetailQueries]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  if (overviewQuery.isPending || phasesQuery.isPending) {
    return <LoadingPanel label="Loading curriculum hierarchy..." />;
  }

  if (overviewQuery.isError || phasesQuery.isError) {
    return (
      <ErrorPanel
        message="Failed to load curriculum phases."
        onRetry={() => phasesQuery.refetch()}
      />
    );
  }

  const stages = overviewQuery.data.data.stages;
  const qLower = textFilter.trim().toLowerCase();
  const filteredPhases = phasesQuery.data.data.filter((p) =>
    qLower
      ? p.title.toLowerCase().includes(qLower) ||
        p.stableId.toLowerCase().includes(qLower) ||
        String(p.phaseNumber) === qLower
      : true,
  );

  const togglePhase = (id: string) => {
    setExpandedPhases((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Curriculum Browser" }]} />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">Curriculum Browser</h1>
        <p className="mt-1 text-xs text-slate-400">
          Expand Stage → Phase → Topic → Subtopic to explore every learning unit and hour estimate.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] p-3">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={textFilter}
            onChange={(e) => setTextFilter(e.target.value)}
            placeholder="Filter phases by title or ID..."
            aria-label="Filter phases"
            className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter curriculum by stage"
          value={stageFilter}
          onChange={(e) => updateParam("stage", e.target.value)}
          className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Stages</option>
          {stages.map((s) => (
            <option key={s.stageNumber} value={String(s.stageNumber)}>
              {s.title}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter curriculum by difficulty"
          value={difficultyFilter}
          onChange={(e) => updateParam("difficulty", e.target.value)}
          className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
          <option value="Expert">Expert</option>
          <option value="Specialization">Specialization</option>
        </select>

        <select
          aria-label="Filter curriculum by priority"
          value={priorityFilter}
          onChange={(e) => updateParam("priority", e.target.value)}
          className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Priorities</option>
          <option value="Essential">Essential</option>
          <option value="Recommended">Recommended</option>
          <option value="Advanced">Advanced</option>
          <option value="Optional">Optional</option>
        </select>
      </div>

      {filteredPhases.length === 0 ? (
        <EmptyPanel
          title="No matching phases"
          description="Clear one or more filters to view the curriculum."
          action={
            <button
              type="button"
              onClick={() => {
                setTextFilter("");
                setSearchParams({});
              }}
              className="rounded border border-slate-700 bg-[#172033] px-3 py-1.5 text-xs text-white"
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {stages.map((stage) => {
            const stagePhases = filteredPhases.filter((p) => p.stageNumber === stage.stageNumber);
            if (stagePhases.length === 0) return null;

            return (
              <section
                key={stage.stageNumber}
                className="rounded-lg border border-slate-800 bg-[#111827]"
              >
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                  <h2 className="text-sm font-semibold text-white">{stage.title}</h2>
                  <span className="font-mono text-xs text-slate-400">
                    {stagePhases.length} phases ·{" "}
                    {stage.totalHours > 0 ? `${stage.totalHours}h` : "Track-based"}
                  </span>
                </div>

                <div className="divide-y divide-slate-800">
                  {stagePhases.map((phase) => {
                    const isPhaseOpen = expandedPhases.includes(phase.stableId);
                    const phaseDetail = phaseDetailMap.get(phase.stableId);

                    return (
                      <div key={phase.stableId} className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            aria-expanded={isPhaseOpen}
                            onClick={() => togglePhase(phase.stableId)}
                            className="flex items-center gap-2 text-left text-sm font-semibold text-slate-100 hover:text-cyan-300"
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
                              {phase.topicCount} topics ·{" "}
                              {phase.estimatedHoursLabel ?? `${phase.estimatedHours}h`}
                            </span>
                          </div>
                        </div>

                        {isPhaseOpen && (
                          <div className="mt-3 space-y-2 pl-6">
                            {!phaseDetail ? (
                              <p className="text-xs text-slate-400">Loading phase topics...</p>
                            ) : (
                              <>
                                {phaseDetail.learningOutcomes.length > 0 && (
                                  <ul className="list-disc space-y-1 pl-4 text-xs text-slate-300">
                                    {phaseDetail.learningOutcomes.map((out, i) => (
                                      <li key={i}>{out}</li>
                                    ))}
                                  </ul>
                                )}
                                <div className="space-y-2 pt-1">
                                  {phaseDetail.topics.map((topic) => {
                                    const isTopicOpen = expandedTopics.includes(topic.stableId);
                                    const topicDetail = topicDetailMap.get(topic.stableId);
                                    return (
                                      <div
                                        key={topic.stableId}
                                        className="rounded-md border border-slate-800 bg-[#0B0F17] p-3"
                                      >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <div className="flex items-center gap-2">
                                            <button
                                              type="button"
                                              aria-expanded={isTopicOpen}
                                              aria-label={`Toggle subtopics for ${topic.title}`}
                                              onClick={() => toggleTopic(topic.stableId)}
                                              className="rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                                            >
                                              {isTopicOpen ? (
                                                <ChevronDown
                                                  className="h-3.5 w-3.5"
                                                  aria-hidden="true"
                                                />
                                              ) : (
                                                <ChevronRight
                                                  className="h-3.5 w-3.5"
                                                  aria-hidden="true"
                                                />
                                              )}
                                            </button>
                                            <Link
                                              to={`/topics/${topic.stableId}`}
                                              className="text-xs font-medium text-cyan-300 hover:text-cyan-200"
                                            >
                                              {topic.code} {topic.title}
                                            </Link>
                                          </div>
                                          <span className="font-mono text-xs text-slate-400">
                                            {topic.subtopicCount} subtopics · {topic.estimatedHours}
                                            h
                                          </span>
                                        </div>

                                        {isTopicOpen && (
                                          <div className="mt-2 border-t border-slate-800/80 pt-2 pl-6">
                                            {!topicDetail ? (
                                              <p className="text-xs text-slate-400">
                                                Loading subtopics...
                                              </p>
                                            ) : (
                                              <ul className="space-y-1">
                                                {topicDetail.subtopics.map((sub) => (
                                                  <li
                                                    key={sub.stableId}
                                                    className="flex items-center justify-between text-xs text-slate-300"
                                                  >
                                                    <span>{sub.title}</span>
                                                    <span className="font-mono text-slate-500">
                                                      {sub.workType} · {sub.estimatedHours}h
                                                    </span>
                                                  </li>
                                                ))}
                                              </ul>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
