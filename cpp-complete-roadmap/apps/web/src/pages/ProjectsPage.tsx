import { useQuery } from "@tanstack/react-query";
import { FolderGit2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Breadcrumbs,
  DifficultyBadge,
  EmptyPanel,
  ErrorPanel,
  LoadingPanel,
} from "../components/ui/Badges";
import { curriculumApi, queryKeys } from "../lib/api";

export function ProjectsPage() {
  const [kindFilter, setKindFilter] = useState("");

  const projectsQuery = useQuery({
    queryKey: queryKeys.projects({ kind: kindFilter || undefined }),
    queryFn: () => curriculumApi.getProjects({ kind: kindFilter || undefined, limit: 100 }),
  });

  if (projectsQuery.isPending) return <LoadingPanel label="Loading projects and capstones..." />;
  if (projectsQuery.isError) {
    return (
      <ErrorPanel message="Failed to load projects." onRetry={() => projectsQuery.refetch()} />
    );
  }

  const projects = projectsQuery.data.data;

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Projects" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Projects &amp; Capstones ({projectsQuery.data.meta.pagination?.total ?? projects.length}
            )
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Source-backed mini-projects, portfolio systems projects, and specialization capstones.
          </p>
        </div>

        <select
          aria-label="Filter projects by kind"
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value)}
          className="rounded border border-slate-700 bg-[#111827] px-3 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Project Kinds (39)</option>
          <option value="CORE_MINI_PROJECT">Core Mini-Projects</option>
          <option value="PORTFOLIO_PROJECT">Portfolio Projects (Phase 26)</option>
          <option value="SPECIALIZATION_CAPSTONE">Specialization Capstones</option>
        </select>
      </div>

      {projects.length === 0 ? (
        <EmptyPanel title="No projects found" description="Try clearing the project kind filter." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((proj) => (
            <article
              key={proj.stableId}
              className="rounded-lg border border-slate-800 bg-[#111827] p-5"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-cyan-400">
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {proj.stableId}
                </span>
                <span className="font-mono text-slate-400">
                  {proj.estimatedHours !== null ? `${proj.estimatedHours}h` : "Integrated"}
                </span>
              </div>
              <h2 className="mt-2 text-base font-semibold text-white">{proj.title}</h2>
              {proj.description && (
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{proj.description}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <DifficultyBadge difficulty={proj.difficulty} />
                {proj.phaseStableId && (
                  <Link
                    to={`/curriculum?phase=${proj.phaseStableId}`}
                    className="text-xs text-cyan-400 hover:underline"
                  >
                    {proj.phaseStableId} →
                  </Link>
                )}
                {proj.specializationStableId && (
                  <Link
                    to={`/specializations/${proj.specializationStableId}`}
                    className="text-xs text-blue-300 hover:underline"
                  >
                    {proj.specializationStableId} →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
