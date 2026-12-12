import { AlertTriangle, ChevronRight, FolderSearch } from "lucide-react";
import { Link } from "react-router-dom";

const difficultyStyles: Record<string, string> = {
  Beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Intermediate: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  Advanced: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  Expert: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Specialization: "border-blue-500/30 bg-blue-500/10 text-blue-300",
};

const priorityStyles: Record<string, string> = {
  Essential: "border-emerald-500/30 bg-emerald-950/60 text-emerald-300",
  Recommended: "border-cyan-500/30 bg-cyan-950/60 text-cyan-300",
  Advanced: "border-violet-500/30 bg-violet-950/60 text-violet-300",
  Optional: "border-slate-600/50 bg-slate-800/70 text-slate-300",
};

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const cls = difficultyStyles[difficulty] ?? "border-slate-700 bg-slate-800 text-slate-300";
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {difficulty}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const cls = priorityStyles[priority] ?? "border-slate-700 bg-slate-800 text-slate-300";
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {priority}
    </span>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-400"
    >
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />}
          {item.to ? (
            <Link to={item.to} className="hover:text-cyan-300">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function LoadingPanel({ label = "Loading curriculum data..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-slate-800 bg-[#111827] p-8 text-center"
    >
      <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-400" />
      <p className="mt-3 text-sm text-slate-400">{label}</p>
    </div>
  );
}

export function ErrorPanel({
  title = "Unable to load curriculum data",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="rounded-lg border border-amber-500/30 bg-[#111827] p-6">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-300">{message}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 rounded-md border border-slate-700 bg-[#172033] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-white"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function EmptyPanel({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-800 bg-[#111827] p-8 text-center">
      <FolderSearch className="mx-auto h-8 w-8 text-slate-500" aria-hidden="true" />
      <h2 className="mt-3 text-sm font-semibold text-white">{title}</h2>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
