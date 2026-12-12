import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { SearchResultItemDto } from "@cpp-roadmap/shared";
import { curriculumApi, queryKeys } from "../../lib/api";

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-cyan-500/25 px-0.5 text-cyan-200">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [input, setInput] = useState("");
  const [debounced, setDebounced] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setInput("");
    setDebounced("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(input.trim());
      setActiveIndex(0);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [input]);

  const searchQuery = useQuery({
    queryKey: queryKeys.search({ q: debounced, limit: 24 }),
    queryFn: ({ signal }) => curriculumApi.search({ q: debounced, limit: 24 }, signal),
    enabled: open && debounced.length > 0,
  });

  const results = useMemo(() => searchQuery.data?.data ?? [], [searchQuery.data]);

  const grouped = useMemo(() => {
    const map = new Map<string, SearchResultItemDto[]>();
    for (const item of results) {
      const existing = map.get(item.type) ?? [];
      existing.push(item);
      map.set(item.type, existing);
    }
    return Array.from(map.entries());
  }, [results]);

  const openItem = (item: SearchResultItemDto) => {
    onClose();
    if (item.url.startsWith("http://") || item.url.startsWith("https://")) {
      window.open(item.url, "_blank", "noopener,noreferrer");
    } else {
      navigate(item.url);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global curriculum search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-700 bg-[#111827] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                onClose();
              } else if (e.key === "ArrowDown" && results.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i + 1) % results.length);
              } else if (e.key === "ArrowUp" && results.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i - 1 + results.length) % results.length);
              } else if (e.key === "Enter" && results[activeIndex]) {
                e.preventDefault();
                openItem(results[activeIndex]);
              }
            }}
            placeholder="Search phases, topics, subtopics, specializations, projects..."
            aria-label="Search curriculum"
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3">
          {!debounced && (
            <p className="px-2 py-6 text-center text-xs text-slate-400">
              Type to search across all 28 phases, 139 topics, 327 subtopics, 12 specializations, 39
              projects, and 49 resources.
            </p>
          )}
          {debounced && searchQuery.isPending && (
            <p role="status" className="px-2 py-6 text-center text-xs text-slate-400">
              Searching curriculum...
            </p>
          )}
          {debounced && searchQuery.isError && (
            <p role="alert" className="px-2 py-6 text-center text-xs text-amber-400">
              Search failed. Verify the API server is running.
            </p>
          )}
          {debounced && searchQuery.isSuccess && results.length === 0 && (
            <p className="px-2 py-6 text-center text-xs text-slate-400">
              No curriculum records matched "{debounced}".
            </p>
          )}
          {grouped.map(([groupType, items]) => (
            <div key={groupType} className="mb-3 last:mb-0">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {groupType}s ({items.length})
              </div>
              <ul className="space-y-1">
                {items.map((item) => {
                  const flatIdx = results.findIndex(
                    (r) => r.id === item.id && r.type === item.type,
                  );
                  const isActive = flatIdx === activeIndex;
                  return (
                    <li key={`${item.type}-${item.id}`}>
                      <button
                        type="button"
                        onClick={() => openItem(item)}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                          isActive
                            ? "bg-[#172033] text-white"
                            : "text-slate-300 hover:bg-[#172033]/70"
                        }`}
                      >
                        <div className="min-w-0 pr-3">
                          <div className="truncate font-medium">
                            <HighlightMatch text={item.title} query={debounced} />
                          </div>
                          {item.subtitle && (
                            <div className="truncate text-xs text-slate-400">{item.subtitle}</div>
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-xs text-slate-500">{item.id}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        {debounced && results.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span>Use ↑ ↓ to navigate, Enter to open</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(`/search?q=${encodeURIComponent(debounced)}`);
              }}
              className="text-cyan-400 hover:text-cyan-300"
            >
              View all results →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
