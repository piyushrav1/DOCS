import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { SearchEntityType } from "@cpp-roadmap/shared";
import { Breadcrumbs, EmptyPanel, ErrorPanel, LoadingPanel } from "../components/ui/Badges";
import { curriculumApi, queryKeys } from "../lib/api";

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get("q") ?? "";
  const typeParam = (searchParams.get("type") ?? "") as SearchEntityType | "";
  const [input, setInput] = useState(qParam);

  const searchQuery = useQuery({
    queryKey: queryKeys.search({ q: qParam, type: typeParam || undefined, limit: 50 }),
    queryFn: ({ signal }) =>
      curriculumApi.search({ q: qParam, type: typeParam || undefined, limit: 50 }, signal),
    enabled: qParam.trim().length > 0,
  });

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Search" }]} />
      <h1 className="text-2xl font-semibold tracking-tight text-white">Search Curriculum</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const next = new URLSearchParams(searchParams);
          if (input.trim()) next.set("q", input.trim());
          else next.delete("q");
          setSearchParams(next);
        }}
        className="flex flex-wrap gap-2"
      >
        <div className="flex flex-1 items-center gap-2 rounded-md border border-slate-700 bg-[#111827] px-3 py-2">
          <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search phases, topics, subtopics, specializations, projects, resources..."
            aria-label="Search query"
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter search by type"
          value={typeParam}
          onChange={(e) => {
            const next = new URLSearchParams(searchParams);
            if (e.target.value) next.set("type", e.target.value);
            else next.delete("type");
            setSearchParams(next);
          }}
          className="rounded-md border border-slate-700 bg-[#111827] px-3 py-2 text-xs text-slate-200"
        >
          <option value="">All Types</option>
          <option value="phase">Phases</option>
          <option value="topic">Topics</option>
          <option value="subtopic">Subtopics</option>
          <option value="specialization">Specializations</option>
          <option value="project">Projects</option>
          <option value="resource">Resources</option>
        </select>
        <button
          type="submit"
          className="rounded-md bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Search
        </button>
      </form>

      {!qParam.trim() ? (
        <EmptyPanel
          title="Enter a search term"
          description="Search for C++ concepts like pointers, templates, ranges, cmake, or concurrency."
        />
      ) : searchQuery.isPending ? (
        <LoadingPanel label={`Searching for "${qParam}"...`} />
      ) : searchQuery.isError ? (
        <ErrorPanel message="Search request failed." onRetry={() => searchQuery.refetch()} />
      ) : searchQuery.data.data.length === 0 ? (
        <EmptyPanel
          title="No results found"
          description={`No curriculum records matched "${qParam}".`}
        />
      ) : (
        <div className="space-y-2">
          <div className="text-xs text-slate-400">
            Found {searchQuery.data.meta.pagination?.total ?? searchQuery.data.data.length} results
            for &ldquo;{qParam}&rdquo;
          </div>
          {searchQuery.data.data.map((item) => {
            const isExternal = item.url.startsWith("http://") || item.url.startsWith("https://");
            return (
              <div
                key={`${item.type}-${item.id}`}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#111827] p-4"
              >
                <div className="min-w-0 pr-4">
                  <div className="font-mono text-[11px] uppercase text-cyan-400">
                    {item.type} · {item.id}
                  </div>
                  {isExternal ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {item.title} ↗
                    </a>
                  ) : (
                    <Link
                      to={item.url}
                      className="mt-1 block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {item.title}
                    </Link>
                  )}
                  {item.subtitle && (
                    <div className="mt-0.5 truncate text-xs text-slate-400">{item.subtitle}</div>
                  )}
                </div>
                {item.estimatedHours !== null && (
                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    {item.estimatedHours}h
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
