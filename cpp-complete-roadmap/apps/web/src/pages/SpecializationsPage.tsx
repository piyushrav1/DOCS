import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, Layers } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  Breadcrumbs,
  DifficultyBadge,
  ErrorPanel,
  LoadingPanel,
  PriorityBadge,
} from "../components/ui/Badges";
import { ApiClientError, curriculumApi, queryKeys } from "../lib/api";

export function SpecializationsPage() {
  const specsQuery = useQuery({
    queryKey: queryKeys.specializations,
    queryFn: curriculumApi.getSpecializations,
  });

  if (specsQuery.isPending) return <LoadingPanel label="Loading specialization tracks..." />;
  if (specsQuery.isError) {
    return (
      <ErrorPanel
        message="Failed to load specialization tracks."
        onRetry={() => specsQuery.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Specializations" }]} />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Specialization Tracks (12)
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Optional post-core career tracks. Track hours are independent of the 1,144 core curriculum
          hours.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specsQuery.data.data.map((spec) => (
          <Link
            key={spec.stableId}
            to={`/specializations/${spec.stableId}`}
            className="rounded-lg border border-slate-800 bg-[#111827] p-5 transition-colors hover:border-cyan-500/40"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-blue-300">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Track {spec.trackNumber}
              </span>
              <span className="font-mono text-slate-400">{spec.estimatedHours}h</span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">{spec.title}</h2>
            <p className="mt-2 line-clamp-2 text-xs text-slate-400">{spec.prerequisitesText}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <DifficultyBadge difficulty={spec.difficulty} />
              <PriorityBadge priority={spec.priority} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SpecializationDetailPage() {
  const { id = "" } = useParams<{ id: string }>();

  const specQuery = useQuery({
    queryKey: queryKeys.specialization(id),
    queryFn: () => curriculumApi.getSpecialization(id),
    enabled: Boolean(id),
  });

  if (specQuery.isPending) return <LoadingPanel label={`Loading track ${id}...`} />;
  if (specQuery.isError) {
    const err = specQuery.error;
    const isNotFound = err instanceof ApiClientError && err.status === 404;
    return (
      <ErrorPanel
        title={isNotFound ? "Specialization not found" : "Error loading specialization"}
        message={err instanceof Error ? err.message : "Failed to load specialization."}
      />
    );
  }

  const spec = specQuery.data.data;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Specializations", to: "/specializations" },
          { label: `Track ${spec.trackNumber}` },
        ]}
      />

      <header className="rounded-lg border border-slate-800 bg-[#111827] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-blue-300">
            {spec.stableId} · Track {spec.trackNumber}
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[#0B0F17] px-2 py-0.5 font-mono text-xs text-slate-300">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {spec.estimatedHours}h (track-specific)
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-semibold text-white">{spec.title}</h1>
        <p className="mt-2 text-xs text-slate-300">
          <strong className="text-slate-100">Prerequisites:</strong> {spec.prerequisitesText}
        </p>
        <div className="mt-4">
          <Link
            to="/specializations"
            className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All 12 specializations
          </Link>
        </div>
      </header>

      <section className="rounded-lg border border-slate-800 bg-[#111827] p-6">
        <h2 className="text-sm font-semibold text-white">Track Topics ({spec.topics.length})</h2>
        <ul className="mt-3 space-y-2">
          {spec.topics.map((topic) => (
            <li
              key={topic.stableId}
              className="flex items-center justify-between rounded border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs"
            >
              <span className="text-slate-100">{topic.title}</span>
              <span className="font-mono text-slate-400">
                {topic.estimatedHours !== null ? `${topic.estimatedHours}h` : "—"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {spec.referencedCorePhases.length > 0 && (
        <section className="rounded-lg border border-slate-800 bg-[#111827] p-6">
          <h2 className="text-sm font-semibold text-white">Referenced Core Phases</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {spec.referencedCorePhases.map((p) => (
              <Link
                key={p.stableId}
                to={`/curriculum?phase=${p.stableId}`}
                className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1 text-xs text-cyan-300 hover:border-cyan-500/50"
              >
                Phase {p.phaseNumber}: {p.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
