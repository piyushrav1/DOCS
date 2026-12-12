import { useQueries, useQuery } from "@tanstack/react-query";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import { GitBranch, ListTree, Network, RotateCcw, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Breadcrumbs,
  DifficultyBadge,
  EmptyPanel,
  ErrorPanel,
  LoadingPanel,
  PriorityBadge,
} from "../components/ui/Badges";
import { AccessibleRoadmapTree } from "../features/roadmap/AccessibleRoadmapTree";
import { RoadmapGraphNode, type RoadmapNodeData } from "../features/roadmap/CustomNodes";
import { layoutGraphWithElk } from "../features/roadmap/elkLayout";
import { curriculumApi, queryKeys } from "../lib/api";
import { useRoadmapStore } from "../stores/roadmapStore";

const nodeTypes = {
  stage: RoadmapGraphNode,
  phase: RoadmapGraphNode,
  topic: RoadmapGraphNode,
  subtopic: RoadmapGraphNode,
};

function RoadmapCanvasInner() {
  const [searchParams, setSearchParams] = useSearchParams();
  const stageFilter = searchParams.get("stage") ?? "";
  const difficultyFilter = searchParams.get("difficulty") ?? "";
  const priorityFilter = searchParams.get("priority") ?? "";
  const [searchTerm, setSearchTerm] = useState("");
  const [layoutNodes, setLayoutNodes] = useState<Array<Node<RoadmapNodeData>>>([]);
  const [layoutEdges, setLayoutEdges] = useState<Edge[]>([]);

  const { fitView } = useReactFlow();
  const {
    viewMode,
    selectedNodeId,
    expandedPhaseIds,
    expandedTopicIds,
    setViewMode,
    selectNode,
    togglePhaseExpanded,
    toggleTopicExpanded,
    resetExpanded,
  } = useRoadmapStore();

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

  const graphQuery = useQuery({
    queryKey: queryKeys.graph({
      level: "phase",
      difficulty: difficultyFilter || undefined,
      priority: priorityFilter || undefined,
    }),
    queryFn: () =>
      curriculumApi.getRoadmapGraph({
        level: "phase",
        difficulty: difficultyFilter || undefined,
        priority: priorityFilter || undefined,
      }),
  });

  const expandedPhaseQueries = useQueries({
    queries: expandedPhaseIds.map((phaseId) => ({
      queryKey: queryKeys.phase(phaseId),
      queryFn: () => curriculumApi.getPhase(phaseId),
    })),
  });

  const expandedTopicQueries = useQueries({
    queries: expandedTopicIds.map((topicId) => ({
      queryKey: queryKeys.topic(topicId),
      queryFn: () => curriculumApi.getTopic(topicId),
    })),
  });

  const phaseDetailsMap = useMemo(() => {
    const map = new Map<
      string,
      NonNullable<(typeof expandedPhaseQueries)[number]["data"]>["data"]
    >();
    for (const q of expandedPhaseQueries) {
      if (q.data?.data) map.set(q.data.data.stableId, q.data.data);
    }
    return map;
  }, [expandedPhaseQueries]);

  const topicDetailsMap = useMemo(() => {
    const map = new Map<
      string,
      NonNullable<(typeof expandedTopicQueries)[number]["data"]>["data"]
    >();
    for (const q of expandedTopicQueries) {
      if (q.data?.data) map.set(q.data.data.stableId, q.data.data);
    }
    return map;
  }, [expandedTopicQueries]);

  const handleToggleExpand = useCallback(
    (nodeId: string) => {
      if (nodeId.startsWith("phase-")) {
        togglePhaseExpanded(nodeId);
      } else if (/^p\d{2}-t\d{2}$/.test(nodeId)) {
        toggleTopicExpanded(nodeId);
      }
    },
    [togglePhaseExpanded, toggleTopicExpanded],
  );

  // Build structural graph (re-layout only when nodes/edges structure changes, NOT on selection!)
  const structuralGraph = useMemo(() => {
    const apiGraph = graphQuery.data?.data;
    if (!apiGraph) return { nodes: [] as Array<Node<RoadmapNodeData>>, edges: [] as Edge[] };

    const stageNumFilter = stageFilter ? Number(stageFilter) : null;
    const allowedStageId = stageNumFilter ? `stage-${stageNumFilter}` : null;

    const baseNodes = apiGraph.nodes.filter((n) => {
      if (!allowedStageId) return true;
      if (n.type === "stage") return n.id === allowedStageId;
      return n.parentId === allowedStageId;
    });

    const nodeMap = new Map<string, Node<RoadmapNodeData>>();
    const edgeList: Edge[] = [];

    for (const n of baseNodes) {
      const canExpand = n.type === "phase" && Number(n.metadata.topicCount ?? 0) > 0;
      nodeMap.set(n.id, {
        id: n.id,
        type: n.type,
        position: { x: 0, y: 0 },
        data: {
          label: n.label,
          nodeType: n.type,
          estimatedHours: n.estimatedHours,
          estimatedHoursLabel: n.estimatedHoursLabel,
          difficulty: n.difficulty,
          priority: n.priority,
          canExpand,
          isExpanded: expandedPhaseIds.includes(n.id),
          onToggleExpand: handleToggleExpand,
          highlightState: "normal",
        },
      });
    }

    for (const e of apiGraph.edges) {
      if (nodeMap.has(e.source) && nodeMap.has(e.target)) {
        const isPrereq = e.relationshipType === "prerequisite_phase";
        edgeList.push({
          id: e.id,
          source: e.source,
          target: e.target,
          animated: false,
          data: { relationshipType: e.relationshipType },
          style: isPrereq
            ? { stroke: "#38bdf8", strokeWidth: 1.75 }
            : { stroke: "#334155", strokeWidth: 1.25, strokeDasharray: "4 3" },
        });
      }
    }

    // Lazily append expanded phases -> topics, and expanded topics -> subtopics
    for (const phaseId of expandedPhaseIds) {
      if (!nodeMap.has(phaseId)) continue;
      const phaseDetail = phaseDetailsMap.get(phaseId);
      if (!phaseDetail) continue;

      for (const topic of phaseDetail.topics) {
        if (!nodeMap.has(topic.stableId)) {
          nodeMap.set(topic.stableId, {
            id: topic.stableId,
            type: "topic",
            position: { x: 0, y: 0 },
            data: {
              label: `${topic.code} ${topic.title}`,
              nodeType: "topic",
              estimatedHours: topic.estimatedHours,
              estimatedHoursLabel: null,
              difficulty: topic.difficulty,
              priority: topic.priority,
              canExpand: topic.subtopicCount > 0,
              isExpanded: expandedTopicIds.includes(topic.stableId),
              onToggleExpand: handleToggleExpand,
              highlightState: "normal",
            },
          });
        }
        edgeList.push({
          id: `edge:hier:${phaseId}->${topic.stableId}`,
          source: phaseId,
          target: topic.stableId,
          data: { relationshipType: "hierarchy_phase_topic" },
          style: { stroke: "#475569", strokeWidth: 1.2, strokeDasharray: "3 3" },
        });

        if (expandedTopicIds.includes(topic.stableId)) {
          const topicDetail = topicDetailsMap.get(topic.stableId);
          if (topicDetail) {
            for (const sub of topicDetail.subtopics) {
              if (!nodeMap.has(sub.stableId)) {
                nodeMap.set(sub.stableId, {
                  id: sub.stableId,
                  type: "subtopic",
                  position: { x: 0, y: 0 },
                  data: {
                    label: sub.title,
                    nodeType: "subtopic",
                    estimatedHours: sub.estimatedHours,
                    estimatedHoursLabel: null,
                    difficulty: topicDetail.difficulty,
                    priority: topicDetail.priority,
                    canExpand: false,
                    isExpanded: false,
                    highlightState: "normal",
                  },
                });
              }
              edgeList.push({
                id: `edge:hier:${topic.stableId}->${sub.stableId}`,
                source: topic.stableId,
                target: sub.stableId,
                data: { relationshipType: "hierarchy_topic_subtopic" },
                style: { stroke: "#334155", strokeWidth: 1, strokeDasharray: "2 2" },
              });
            }
          }
        }
      }
    }

    return { nodes: Array.from(nodeMap.values()), edges: edgeList };
  }, [
    graphQuery.data,
    stageFilter,
    expandedPhaseIds,
    expandedTopicIds,
    phaseDetailsMap,
    topicDetailsMap,
    handleToggleExpand,
  ]);

  useEffect(() => {
    let active = true;
    layoutGraphWithElk(structuralGraph.nodes, structuralGraph.edges)
      .then((positioned) => {
        if (!active || typeof window === "undefined") return;
        setLayoutNodes(positioned);
        setLayoutEdges(structuralGraph.edges);
      })
      .catch(() => {
        // Ignore layout cancellation on unmount
      });
    return () => {
      active = false;
    };
  }, [structuralGraph]);

  // Apply selection/search highlighting without triggering ELK re-layout (prevents jitter!)
  const { styledNodes, styledEdges } = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const prereqIds = new Set<string>();
    const succIds = new Set<string>();

    if (selectedNodeId) {
      const targetPhaseId = /^p\d{2}-t\d{2}/.test(selectedNodeId)
        ? `phase-${selectedNodeId.slice(1, 3)}`
        : selectedNodeId;
      for (const e of layoutEdges) {
        if (e.data?.relationshipType === "prerequisite_phase") {
          if (e.target === targetPhaseId) prereqIds.add(e.source);
          if (e.source === targetPhaseId) succIds.add(e.target);
        }
      }
    }

    const nodes = layoutNodes.map((n) => {
      let highlightState: RoadmapNodeData["highlightState"] = "normal";
      if (q && n.data.label.toLowerCase().includes(q)) {
        highlightState = "search";
      } else if (selectedNodeId) {
        if (n.id === selectedNodeId) highlightState = "selected";
        else if (prereqIds.has(n.id)) highlightState = "prereq";
        else if (succIds.has(n.id)) highlightState = "successor";
        else highlightState = "dimmed";
      }
      return { ...n, data: { ...n.data, highlightState } };
    });

    const edges = layoutEdges.map((e) => {
      if (!selectedNodeId) return e;
      const isRel =
        e.data?.relationshipType === "prerequisite_phase" &&
        (prereqIds.has(e.source) || succIds.has(e.target)) &&
        (e.target === selectedNodeId ||
          e.source === selectedNodeId ||
          e.target === `phase-${selectedNodeId.slice(1, 3)}` ||
          e.source === `phase-${selectedNodeId.slice(1, 3)}`);
      return {
        ...e,
        style: {
          ...e.style,
          opacity: isRel ? 1 : 0.2,
          strokeWidth: isRel ? 2.4 : 1,
        },
      };
    });

    return { styledNodes: nodes, styledEdges: edges };
  }, [layoutNodes, layoutEdges, selectedNodeId, searchTerm]);

  const selectedNode = useMemo(
    () => layoutNodes.find((n) => n.id === selectedNodeId) ?? null,
    [layoutNodes, selectedNodeId],
  );

  const selectedPhaseSummary = useMemo(() => {
    if (!selectedNodeId) return null;
    const phaseId = /^p\d{2}-t\d{2}/.test(selectedNodeId)
      ? `phase-${selectedNodeId.slice(1, 3)}`
      : selectedNodeId;
    return phasesQuery.data?.data.find((p) => p.stableId === phaseId) ?? null;
  }, [selectedNodeId, phasesQuery.data]);

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  if (overviewQuery.isPending || graphQuery.isPending || phasesQuery.isPending) {
    return <LoadingPanel label="Loading interactive roadmap graph..." />;
  }

  if (overviewQuery.isError || graphQuery.isError || phasesQuery.isError) {
    return (
      <ErrorPanel
        message="Could not fetch roadmap graph from /api/v1/roadmap/graph."
        onRetry={() => {
          graphQuery.refetch();
          phasesQuery.refetch();
        }}
      />
    );
  }

  const stages = overviewQuery.data.data.stages;
  const phases = phasesQuery.data.data;

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Interactive Roadmap" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Interactive C++ Roadmap
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Click a phase&apos;s expand button to reveal topics, or select any node to inspect
            prerequisites and successors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex rounded-md border border-slate-700 bg-[#111827] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("graph")}
              aria-pressed={viewMode === "graph"}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
                viewMode === "graph"
                  ? "bg-[#172033] text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              Graph View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("tree")}
              aria-pressed={viewMode === "tree"}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
                viewMode === "tree"
                  ? "bg-[#172033] text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ListTree className="h-3.5 w-3.5" aria-hidden="true" />
              Tree View
            </button>
          </div>
        </div>
      </div>

      {/* Filters toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] p-3">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Highlight nodes..."
            aria-label="Highlight roadmap nodes"
            className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by stage"
          value={stageFilter}
          onChange={(e) => updateFilter("stage", e.target.value)}
          className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Stages (1–7)</option>
          {stages.map((s) => (
            <option key={s.stageNumber} value={String(s.stageNumber)}>
              {s.title}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by difficulty"
          value={difficultyFilter}
          onChange={(e) => updateFilter("difficulty", e.target.value)}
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
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => updateFilter("priority", e.target.value)}
          className="rounded border border-slate-700 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-200"
        >
          <option value="">All Priorities</option>
          <option value="Essential">Essential</option>
          <option value="Recommended">Recommended</option>
          <option value="Advanced">Advanced</option>
          <option value="Optional">Optional</option>
        </select>

        <button
          type="button"
          onClick={() => {
            resetExpanded();
            setSearchTerm("");
            setSearchParams({});
            window.setTimeout(() => fitView({ duration: 200 }), 50);
          }}
          className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[#172033] px-2.5 py-1.5 text-xs text-slate-200 hover:border-cyan-500/50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {viewMode === "tree" ? (
        phases.length === 0 ? (
          <EmptyPanel
            title="No phases match your filters"
            description="Try clearing the stage, difficulty, or priority filters."
          />
        ) : (
          <AccessibleRoadmapTree stages={stages} phases={phases} />
        )
      ) : styledNodes.length === 0 ? (
        <EmptyPanel
          title="No graph nodes match your filters"
          description="Try resetting your stage, difficulty, or priority filters."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="relative h-[620px] overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17]">
            <ReactFlow
              nodes={styledNodes}
              edges={styledEdges}
              nodeTypes={nodeTypes}
              onNodeClick={(_e, node) => selectNode(node.id)}
              onPaneClick={() => selectNode(null)}
              fitView
              minZoom={0.2}
              maxZoom={1.6}
              proOptions={{ hideAttribution: true }}
            >
              <Background color="#1e293b" gap={20} />
              <Controls className="!border-slate-700 !bg-[#111827] !text-slate-200" />
              <MiniMap
                nodeColor="#1e293b"
                maskColor="rgba(11, 15, 23, 0.75)"
                className="!border !border-slate-800 !bg-[#111827]"
              />
            </ReactFlow>

            {/* Legend */}
            <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-slate-800 bg-[#111827]/95 px-3 py-2 text-[11px] text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-cyan-400" /> Phase Prerequisite
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t border-dashed border-slate-400" /> Hierarchy
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-amber-400" /> Prerequisite
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-emerald-400" /> Successor
                </span>
              </div>
            </div>
          </div>

          {/* Detail panel */}
          <aside
            aria-label="Selected node details"
            className="rounded-lg border border-slate-800 bg-[#111827] p-4"
          >
            {!selectedNode ? (
              <div className="py-12 text-center text-xs text-slate-400">
                <GitBranch className="mx-auto mb-2 h-6 w-6 text-slate-500" aria-hidden="true" />
                Select any Stage, Phase, Topic, or Subtopic node to inspect its prerequisites,
                hours, and links.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-xs text-cyan-400">{selectedNode.id}</div>
                    <h2 className="mt-1 text-base font-semibold text-white">
                      {selectedNode.data.label}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Clear node selection"
                    onClick={() => selectNode(null)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedNode.data.difficulty && (
                    <DifficultyBadge difficulty={selectedNode.data.difficulty} />
                  )}
                  {selectedNode.data.priority && (
                    <PriorityBadge priority={selectedNode.data.priority} />
                  )}
                  <span className="rounded border border-slate-700 bg-[#0B0F17] px-2 py-0.5 font-mono text-xs text-slate-300">
                    {selectedNode.data.estimatedHoursLabel ??
                      `${selectedNode.data.estimatedHours}h`}
                  </span>
                </div>

                {selectedPhaseSummary && (
                  <div className="space-y-2 border-t border-slate-800 pt-3 text-xs">
                    <div className="font-medium text-slate-200">Declared Phase Prerequisites</div>
                    <p className="text-slate-400">{selectedPhaseSummary.prerequisitesText}</p>
                    {selectedNode.data.nodeType === "topic" && (
                      <p className="rounded border border-slate-800 bg-[#0B0F17] p-2 text-[11px] text-slate-400">
                        Note: Prerequisites in v1.1.0 are declared at the phase level; no separate
                        topic-to-topic edges are defined.
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-2 border-t border-slate-800 pt-3">
                  {/^p\d{2}-t\d{2}$/.test(selectedNode.id) && (
                    <Link
                      to={`/topics/${selectedNode.id}`}
                      className="rounded-md bg-cyan-500 px-3 py-2 text-center text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                    >
                      Open Topic Page →
                    </Link>
                  )}
                  {selectedNode.id.startsWith("phase-") && (
                    <Link
                      to={`/curriculum?phase=${selectedNode.id}`}
                      className="rounded-md border border-slate-700 bg-[#172033] px-3 py-2 text-center text-xs font-medium text-slate-100 hover:border-cyan-500/50"
                    >
                      Browse Phase in Curriculum →
                    </Link>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export function RoadmapPage() {
  return (
    <ReactFlowProvider>
      <RoadmapCanvasInner />
    </ReactFlowProvider>
  );
}
