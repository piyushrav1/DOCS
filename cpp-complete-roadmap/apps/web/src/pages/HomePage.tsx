import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Compass, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { DifficultyBadge, ErrorPanel, LoadingPanel, PriorityBadge } from "../components/ui/Badges";
import { curriculumApi, queryKeys } from "../lib/api";

export function HomePage() {
  const overviewQuery = useQuery({
    queryKey: queryKeys.overview,
    queryFn: curriculumApi.getOverview,
  });

  const specsQuery = useQuery({
    queryKey: queryKeys.specializations,
    queryFn: curriculumApi.getSpecializations,
  });

  if (overviewQuery.isPending || specsQuery.isPending) {
    return <LoadingPanel label="Loading C++ Complete Roadmap overview..." />;
  }

  if (overviewQuery.isError || specsQuery.isError) {
    return (
      <ErrorPanel
        message="Unable to reach the curriculum API. Start the backend with pnpm dev:api."
        onRetry={() => {
          overviewQuery.refetch();
          specsQuery.refetch();
        }}
      />
    );
  }

  const overview = overviewQuery.data.data;
  const specs = specsQuery.data.data;

  const stats = [
    { label: "Learning Phases", value: String(overview.counts.phases) },
    { label: "Major Topics", value: String(overview.counts.topics) },
    { label: "Subtopics", value: String(overview.counts.subtopics) },
    { label: "Specializations", value: String(overview.counts.specializations) },
    { label: "Core Hours", value: overview.counts.coreHours.toLocaleString() },
    { label: "Projects & Capstones", value: String(overview.counts.projectsAndCapstones) },
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
          Audited Curriculum · v{overview.curriculumVersion}
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          C++ Complete Roadmap
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          An interactive, dependency-verified learning platform taking learners from computer
          science foundations and core C++ syntax to templates, concurrency, low-level internals,
          and 12 industry specialization tracks.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 rounded-md bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore Roadmap
          </Link>
          <Link
            to="/curriculum"
            className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#172033] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-cyan-500/50"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Browse Curriculum
          </Link>
        </div>

        {/* Verified API Statistics */}
        <dl className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-800 pt-6 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-md border border-slate-800 bg-[#0B0F17] p-3">
              <dt className="text-xs text-slate-400">{stat.label}</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Seven Learning Stages */}
      <section aria-labelledby="stages-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="stages-heading" className="text-xl font-semibold text-white">
              Seven Progressive Learning Stages
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Structured progression from absolute beginner foundations to specialization tracks.
            </p>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
          >
            Open Interactive Graph <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {overview.stages.map((stage) => (
            <Link
              key={stage.stageNumber}
              to={`/curriculum?stage=${stage.stageNumber}`}
              className="group rounded-lg border border-slate-800 bg-[#111827] p-4 transition-colors hover:border-cyan-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400">Stage {stage.stageNumber}</span>
                <span className="font-mono text-xs text-slate-400">
                  {stage.totalHours > 0 ? `${stage.totalHours}h` : "Track-based"}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-semibold text-white group-hover:text-cyan-300">
                {stage.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Phases {stage.phaseNumbers[0]}–{stage.phaseNumbers[stage.phaseNumbers.length - 1]} (
                {stage.phaseNumbers.length} phases)
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Specialization Tracks */}
      <section aria-labelledby="specs-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="specs-heading" className="text-xl font-semibold text-white">
              12 Specialization Tracks
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Optional domain tracks built on top of the core curriculum (hours tracked separately).
            </p>
          </div>
          <Link
            to="/specializations"
            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
          >
            All Specializations <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((spec) => (
            <Link
              key={spec.stableId}
              to={`/specializations/${spec.stableId}`}
              className="rounded-lg border border-slate-800 bg-[#111827] p-4 transition-colors hover:border-cyan-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-300">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Track {spec.trackNumber}
                </span>
                <span className="font-mono text-xs text-slate-400">{spec.estimatedHours}h</span>
              </div>
              <h3 className="mt-2 text-sm font-semibold text-white">{spec.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <DifficultyBadge difficulty={spec.difficulty} />
                <PriorityBadge priority={spec.priority} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
