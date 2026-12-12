import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppRoutes, createAppQueryClient } from "./App";

function createFetchMock() {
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
            stages: [
              { stageNumber: 1, title: "1. Foundation", phaseNumbers: [0, 1], totalHours: 40 },
              {
                stageNumber: 2,
                title: "2. Core C++",
                phaseNumbers: [2, 3, 4, 5, 6, 7],
                totalHours: 210,
              },
            ],
          },
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }
    if (url.endsWith("/curriculum/specializations")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              stableId: "spec-01",
              trackNumber: 1,
              title: "Systems Programming",
              stageTitle: "7. Specialization",
              difficulty: "Specialization",
              priority: "Optional",
              estimatedHours: 100,
              prerequisitesText: "Phases 0-25",
              referencedCorePhaseNumbers: [14, 17],
              topicCount: 4,
            },
          ],
          meta: { curriculumVersion: "1.1.0" },
        }),
      };
    }
    return {
      ok: false,
      status: 404,
      json: async () => ({ error: { code: "NOT_FOUND", message: "Not found" } }),
    };
  });
}

describe("App Shell & HomePage", () => {
  it("renders landing page with API-backed statistics, stages, and specializations", async () => {
    vi.stubGlobal("fetch", createFetchMock());

    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "C++ Complete Roadmap" })).toBeInTheDocument();
    });
    expect(screen.getByText("28")).toBeInTheDocument();
    expect(screen.getByText("139")).toBeInTheDocument();
    expect(screen.getByText("327")).toBeInTheDocument();
    expect(screen.getByText("1,144")).toBeInTheDocument();
    expect(screen.getByText("1. Foundation")).toBeInTheDocument();
    expect(screen.getByText("Systems Programming")).toBeInTheDocument();
  });

  it("renders 404 page on unknown routes and supports mobile menu toggle", async () => {
    vi.stubGlobal("fetch", createFetchMock());

    render(
      <QueryClientProvider client={createAppQueryClient()}>
        <MemoryRouter initialEntries={["/non-existent-route"]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText("Page not found")).toBeInTheDocument();
    const menuBtn = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(menuBtn);
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
  });
});
