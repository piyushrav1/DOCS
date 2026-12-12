import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { AppRoutes, createAppQueryClient } from "../App";

beforeAll(() => {
  // React Flow requires ResizeObserver in jsdom
  class MockResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", MockResizeObserver);
});

function createRouteFetchMock() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);

    if (url.endsWith("/curriculum")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            curriculumVersion: "1.1.0",
            dataSource: "json",
            counts: {
              phases: 28,
              specializations: 12,
              topics: 139,
              subtopics: 327,
              coreHours: 1144,
              projectsAndCapstones: 39,
              resources: 49,
            },
            stages: [{ stageNumber: 1, title: "1. Foundation", phaseNumbers: [0], totalHours: 24 }],
          },
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }

    if (url.includes("/curriculum/phases?")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              stableId: "phase-00",
              phaseNumber: 0,
              title: "Computer Science and Programming Foundations",
              stageNumber: 1,
              stageTitle: "1. Foundation",
              difficulty: "Beginner",
              priority: "Essential",
              estimatedHours: 24,
              estimatedHoursLabel: null,
              prerequisitesText: "None",
              dependsOnPhaseIds: [],
              topicCount: 4,
            },
          ],
          meta: { curriculumVersion: "1.1.0", pagination: { limit: 50, offset: 0, total: 1 } },
        }),
      };
    }

    if (url.endsWith("/curriculum/phases/phase-00")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            stableId: "phase-00",
            phaseNumber: 0,
            title: "Computer Science and Programming Foundations",
            stageNumber: 1,
            stageTitle: "1. Foundation",
            difficulty: "Beginner",
            priority: "Essential",
            estimatedHours: 24,
            estimatedHoursLabel: null,
            prerequisitesText: "None",
            dependsOnPhaseIds: [],
            topicCount: 1,
            parallelizableWithPhaseNumbers: [],
            learningOutcomes: ["Understand CPU and RAM"],
            completionCriteria: ["Score >= 85%"],
            methodology: "60% theory",
            resourcesSummary: "LearnCpp",
            miniProjectNotes: null,
            topics: [
              {
                stableId: "p00-t01",
                phaseStableId: "phase-00",
                code: "0.1",
                title: "How Computers Work",
                difficulty: "Beginner",
                priority: "Essential",
                estimatedHours: 6,
                subtopicCount: 1,
                orderIndex: 0,
              },
            ],
            directPrerequisites: [],
            directSuccessors: [],
          },
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }

    if (url.endsWith("/curriculum/topics/p00-t01")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            stableId: "p00-t01",
            phaseStableId: "phase-00",
            phaseTitle: "Computer Science and Programming Foundations",
            code: "0.1",
            title: "How Computers Work",
            difficulty: "Beginner",
            priority: "Essential",
            estimatedHours: 6,
            subtopicCount: 1,
            orderIndex: 0,
            description: "CPU fetch-decode-execute cycle.",
            learningOutcomes: [],
            completionCriteria: [],
            subtopics: [
              {
                stableId: "p00-t01-s01",
                topicStableId: "p00-t01",
                title: "CPU fetch-decode-execute cycle & registers",
                workType: "Theory",
                estimatedHours: 2,
                orderIndex: 0,
              },
            ],
            directPrerequisites: [],
            transitivePrerequisites: [],
            directSuccessors: [],
            transitiveSuccessors: [],
          },
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }

    if (url.includes("/roadmap/graph")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            level: "phase",
            nodes: [
              {
                id: "stage-1",
                type: "stage",
                label: "1. Foundation",
                parentId: null,
                estimatedHours: 24,
                estimatedHoursLabel: null,
                difficulty: null,
                priority: null,
                metadata: {},
              },
              {
                id: "phase-00",
                type: "phase",
                label: "Phase 0: Computer Science and Programming Foundations",
                parentId: "stage-1",
                estimatedHours: 24,
                estimatedHoursLabel: null,
                difficulty: "Beginner",
                priority: "Essential",
                metadata: { topicCount: 4 },
              },
            ],
            edges: [
              {
                id: "edge:hier:stage-1->phase-00",
                source: "stage-1",
                target: "phase-00",
                relationshipType: "hierarchy_stage_phase",
              },
            ],
          },
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }

    if (url.includes("/search")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              id: "p00-t01",
              type: "topic",
              title: "0.1 How Computers Work",
              subtitle: "Phase 0",
              phaseStableId: "phase-00",
              difficulty: "Beginner",
              priority: "Essential",
              estimatedHours: 6,
              url: "/topics/p00-t01",
            },
          ],
          meta: { curriculumVersion: "1.1.0", pagination: { limit: 50, offset: 0, total: 1 } },
        }),
      };
    }

    return {
      ok: false,
      status: 404,
      json: async () => ({ error: { code: "TOPIC_NOT_FOUND", message: "Topic not found" } }),
    };
  });
}

describe("Gate 4 Pages: Roadmap, Curriculum, Topic, Search", () => {
  it("loads /roadmap and toggles to accessible Tree View", async () => {
    vi.stubGlobal("fetch", createRouteFetchMock());
    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/roadmap"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Interactive C++ Roadmap" })).toBeInTheDocument();
    });

    const treeBtn = screen.getByRole("button", { name: "Tree View" });
    fireEvent.click(treeBtn);

    await waitFor(() => {
      expect(
        screen.getByText("Phase 0: Computer Science and Programming Foundations"),
      ).toBeInTheDocument();
    });
  });

  it("renders /curriculum and expands phase to reveal topic links", async () => {
    vi.stubGlobal("fetch", createRouteFetchMock());
    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/curriculum"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(
        screen.getByText("Phase 0: Computer Science and Programming Foundations"),
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText("Phase 0: Computer Science and Programming Foundations"));

    await waitFor(() => {
      expect(screen.getByText("0.1 How Computers Work")).toBeInTheDocument();
    });
  });

  it("renders valid /topics/p00-t01 and 404 for unknown topic", async () => {
    vi.stubGlobal("fetch", createRouteFetchMock());
    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/topics/p00-t01"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "0.1 How Computers Work" })).toBeInTheDocument();
    });
    expect(screen.getByText("CPU fetch-decode-execute cycle & registers")).toBeInTheDocument();

    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/topics/p99-t99"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText("Topic not found")).toBeInTheDocument();
    });
  });

  it("renders /search results from API", async () => {
    vi.stubGlobal("fetch", createRouteFetchMock());
    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/search?q=computers"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText("0.1 How Computers Work")).toBeInTheDocument();
    });
  });
});
