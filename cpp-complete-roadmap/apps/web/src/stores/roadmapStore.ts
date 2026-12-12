import { create } from "zustand";

export type RoadmapViewMode = "graph" | "tree";

interface RoadmapUiState {
  viewMode: RoadmapViewMode;
  selectedNodeId: string | null;
  expandedPhaseIds: string[];
  expandedTopicIds: string[];
  setViewMode: (mode: RoadmapViewMode) => void;
  selectNode: (id: string | null) => void;
  togglePhaseExpanded: (phaseId: string) => void;
  toggleTopicExpanded: (topicId: string) => void;
  resetExpanded: () => void;
}

export const useRoadmapStore = create<RoadmapUiState>((set) => ({
  viewMode: "graph",
  selectedNodeId: null,
  expandedPhaseIds: [],
  expandedTopicIds: [],
  setViewMode: (viewMode) => set({ viewMode }),
  selectNode: (selectedNodeId) => set({ selectedNodeId }),
  togglePhaseExpanded: (phaseId) =>
    set((state) => {
      const exists = state.expandedPhaseIds.includes(phaseId);
      return {
        expandedPhaseIds: exists
          ? state.expandedPhaseIds.filter((id) => id !== phaseId)
          : [...state.expandedPhaseIds, phaseId],
      };
    }),
  toggleTopicExpanded: (topicId) =>
    set((state) => {
      const exists = state.expandedTopicIds.includes(topicId);
      return {
        expandedTopicIds: exists
          ? state.expandedTopicIds.filter((id) => id !== topicId)
          : [...state.expandedTopicIds, topicId],
      };
    }),
  resetExpanded: () =>
    set({
      selectedNodeId: null,
      expandedPhaseIds: [],
      expandedTopicIds: [],
    }),
}));
