import { Handle, Position, type NodeProps } from "@xyflow/react";
import { ChevronDown, ChevronRight, Clock } from "lucide-react";
import { memo } from "react";

export interface RoadmapNodeData extends Record<string, unknown> {
  label: string;
  nodeType: "stage" | "phase" | "topic" | "subtopic";
  estimatedHours: number;
  estimatedHoursLabel: string | null;
  difficulty: string | null;
  priority: string | null;
  isExpanded?: boolean;
  canExpand?: boolean;
  onToggleExpand?: (id: string) => void;
  highlightState?: "selected" | "prereq" | "successor" | "dimmed" | "search" | "normal";
}

function getHighlightBorder(state: RoadmapNodeData["highlightState"], fallback: string): string {
  switch (state) {
    case "selected":
      return "border-cyan-400 ring-2 ring-cyan-400/40";
    case "prereq":
      return "border-amber-400 ring-1 ring-amber-400/40";
    case "successor":
      return "border-emerald-400 ring-1 ring-emerald-400/40";
    case "search":
      return "border-violet-400 ring-2 ring-violet-400/40";
    default:
      return fallback;
  }
}

export const RoadmapGraphNode = memo(function RoadmapGraphNode({
  id,
  data,
}: NodeProps & { data: RoadmapNodeData }) {
  const dimmed = data.highlightState === "dimmed";
  const baseOpacity = dimmed ? "opacity-35" : "opacity-100";

  const typeBadge =
    data.nodeType === "stage"
      ? "bg-blue-500/15 text-blue-300 border-blue-500/30"
      : data.nodeType === "phase"
        ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/30"
        : data.nodeType === "topic"
          ? "bg-violet-500/15 text-violet-300 border-violet-500/30"
          : "bg-slate-700/60 text-slate-300 border-slate-600";

  const defaultBorder =
    data.nodeType === "stage"
      ? "border-blue-500/40 bg-[#172033]"
      : data.nodeType === "phase"
        ? "border-slate-700 bg-[#111827]"
        : data.nodeType === "topic"
          ? "border-slate-700/80 bg-[#0F1624]"
          : "border-slate-800 bg-[#0B0F17]";

  const borderCls = getHighlightBorder(data.highlightState, defaultBorder);
  const hoursText = data.estimatedHoursLabel ?? `${data.estimatedHours}h`;

  return (
    <div
      className={`w-[248px] rounded-md border px-3 py-2.5 shadow-sm transition-opacity ${defaultBorder} ${borderCls} ${baseOpacity}`}
    >
      <Handle type="target" position={Position.Left} className="!h-2 !w-2 !bg-slate-500" />
      <div className="flex items-start justify-between gap-2">
        <span
          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase ${typeBadge}`}
        >
          {data.nodeType}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {hoursText}
          </span>
          {data.canExpand && data.onToggleExpand && (
            <button
              type="button"
              aria-label={data.isExpanded ? `Collapse ${data.label}` : `Expand ${data.label}`}
              onClick={(e) => {
                e.stopPropagation();
                data.onToggleExpand?.(id);
              }}
              className="rounded border border-slate-700 bg-slate-900 p-0.5 text-slate-300 hover:border-cyan-500 hover:text-white"
            >
              {data.isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      <div className="mt-1.5 line-clamp-2 text-xs font-medium leading-snug text-slate-100">
        {data.label}
      </div>

      {data.difficulty && (
        <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
          <span>{data.difficulty}</span>
          <span className="font-mono text-slate-500">{id}</span>
        </div>
      )}
      <Handle type="source" position={Position.Right} className="!h-2 !w-2 !bg-slate-500" />
    </div>
  );
});
