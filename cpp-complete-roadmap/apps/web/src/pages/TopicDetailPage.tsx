import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Clock, GitFork } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  Breadcrumbs,
  DifficultyBadge,
  ErrorPanel,
  LoadingPanel,
  PriorityBadge,
} from "../components/ui/Badges";
import { ApiClientError, curriculumApi, queryKeys } from "../lib/api";

export function TopicDetailPage() {
  const { id = "" } = useParams<{ id: string }>();

  const topicQuery = useQuery({
    queryKey: queryKeys.topic(id),
    queryFn: () => curriculumApi.getTopic(id),
    enabled: Boolean(id),
  });

  const phaseQuery = useQuery({
    queryKey: queryKeys.phase(topicQuery.data?.data.phaseStableId ?? ""),
    queryFn: () => curriculumApi.getPhase(topicQuery.data?.data.phaseStableId ?? ""),
    enabled: Boolean(topicQuery.data?.data.phaseStableId),
  });

  if (topicQuery.isPending) {
    return <LoadingPanel label={`Loading topic ${id}...`} />;
  }

  if (topicQuery.isError) {
    const err = topicQuery.error;
    const isNotFound = err instanceof ApiClientError && err.status === 404;
    return (
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Curriculum", to: "/curriculum" },
            { label: id || "Topic" },
          ]}
        />
        <ErrorPanel
          title={isNotFound ? "Topic not found" : "Error loading topic"}
          message={err instanceof Error ? err.message : "Could not load topic details."}
          onRetry={isNotFound ? undefined : () => topicQuery.refetch()}
        />
      </div>
    );
  }

  const topic = topicQuery.data.data;
  const phase = phaseQuery.data?.data;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Curriculum", to: "/curriculum" },
          {
            label: `Phase ${topic.phaseStableId.replace("phase-", "")}`,
            to: `/curriculum?phase=${topic.phaseStableId}`,
          },
          { label: topic.stableId },
        ]}
      />

      <header className="rounded-lg border border-slate-800 bg-[#111827] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-cyan-400">
            {topic.stableId} · {topic.phaseTitle}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <DifficultyBadge difficulty={topic.difficulty} />
            <PriorityBadge priority={topic.priority} />
            <span className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[#0B0F17] px-2 py-0.5 font-mono text-xs text-slate-300">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {topic.estimatedHours}h
            </span>
          </div>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
          {topic.code} {topic.title}
        </h1>

        {topic.description ? (
          <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-slate-300">
            {topic.description.split("\n").map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs italic text-slate-500">
            No standalone topic description is provided in the source Markdown beyond its subtopics.
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to={`/curriculum?phase=${topic.phaseStableId}`}
            className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[#172033] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to {topic.phaseStableId}
          </Link>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-500/50"
          >
            View in Roadmap Graph
          </Link>
        </div>
      </header>

      {/* Subtopics Table */}
      <section className="rounded-lg border border-slate-800 bg-[#111827] p-6">
        <h2 className="flex items-center gap-2 text-base font-semibold text-white">
          <BookOpen className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          Subtopics ({topic.subtopics.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 pr-3 font-medium">ID</th>
                <th className="py-2 pr-3 font-medium">Subtopic</th>
                <th className="py-2 pr-3 font-medium">Type</th>
                <th className="py-2 text-right font-medium">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {topic.subtopics.map((sub) => (
                <tr key={sub.stableId} id={sub.stableId}>
                  <td className="py-2.5 pr-3 font-mono text-slate-400">{sub.stableId}</td>
                  <td className="py-2.5 pr-3 text-slate-100">{sub.title}</td>
                  <td className="py-2.5 pr-3 text-slate-300">{sub.workType}</td>
                  <td className="py-2.5 text-right font-mono text-slate-200">
                    {sub.estimatedHours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Prerequisites & Successors */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-lg border border-slate-800 bg-[#111827] p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <GitFork className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Phase Prerequisites
          </h2>
          {topic.directPrerequisites.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">No prerequisite phases required.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {topic.directPrerequisites.map((p) => (
                <li
                  key={p.stableId}
                  className="rounded border border-slate-800 bg-[#0B0F17] p-2.5 text-xs"
                >
                  <Link
                    to={`/curriculum?phase=${p.stableId}`}
                    className="font-medium text-cyan-300 hover:underline"
                  >
                    Phase {p.phaseNumber}: {p.title}
                  </Link>
                  <span className="ml-2 font-mono text-slate-500">({p.estimatedHours}h)</span>
                </li>
              ))}
            </ul>
          )}
          {topic.transitivePrerequisites.length > 0 && (
            <p className="mt-3 text-[11px] text-slate-400">
              Indirect prerequisites:{" "}
              {topic.transitivePrerequisites.map((p) => p.stableId).join(", ")}
            </p>
          )}
        </section>

        <section className="rounded-lg border border-slate-800 bg-[#111827] p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <GitFork className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Phase Successors
          </h2>
          {topic.directSuccessors.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">No direct successor phases.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {topic.directSuccessors.map((p) => (
                <li
                  key={p.stableId}
                  className="rounded border border-slate-800 bg-[#0B0F17] p-2.5 text-xs"
                >
                  <Link
                    to={`/curriculum?phase=${p.stableId}`}
                    className="font-medium text-cyan-300 hover:underline"
                  >
                    Phase {p.phaseNumber}: {p.title}
                  </Link>
                  <span className="ml-2 font-mono text-slate-500">({p.estimatedHours}h)</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Phase Outcomes & Completion Criteria */}
      {phase && (
        <section className="rounded-lg border border-slate-800 bg-[#111827] p-6">
          <h2 className="text-sm font-semibold text-white">
            Phase {phase.phaseNumber} Outcomes &amp; Completion Criteria
          </h2>
          {phase.learningOutcomes.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-300">
              {phase.learningOutcomes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
          {phase.completionCriteria.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-emerald-300/90">
              {phase.completionCriteria.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
          {phase.resourcesSummary && (
            <p className="mt-3 text-xs text-slate-400">
              <strong className="text-slate-200">Phase Resources:</strong> {phase.resourcesSummary}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
