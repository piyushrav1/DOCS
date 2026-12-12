import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

describe("Foundation App", () => {
  it("renders the platform heading and curriculum version", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          status: "ok",
          service: "@cpp-roadmap/api",
          curriculumVersion: "1.1.0",
          environment: "test",
          uptimeSeconds: 0.5,
          timestamp: new Date().toISOString(),
        }),
      }),
    );

    render(<App />);
    expect(screen.getByText("C++ Complete Roadmap")).toBeInTheDocument();
    expect(screen.getByText("v1.1.0")).toBeInTheDocument();
    expect(screen.getByText("Beginner-to-Expert C++ Curriculum Platform")).toBeInTheDocument();
  });
});
