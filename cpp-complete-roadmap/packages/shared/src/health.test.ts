import { describe, expect, it } from "vitest";
import { CURRICULUM_VERSION, HealthResponseSchema } from "./index.js";

describe("HealthResponseSchema", () => {
  it("validates a compliant health payload", () => {
    const parsed = HealthResponseSchema.parse({
      status: "ok",
      service: "@cpp-roadmap/api",
      curriculumVersion: CURRICULUM_VERSION,
      environment: "test",
      uptimeSeconds: 1.25,
      timestamp: new Date().toISOString(),
    });

    expect(parsed.status).toBe("ok");
    expect(parsed.curriculumVersion).toBe("1.1.0");
  });

  it("rejects invalid status values", () => {
    const result = HealthResponseSchema.safeParse({
      status: "degraded",
      service: "@cpp-roadmap/api",
      curriculumVersion: "1.1.0",
      environment: "test",
      uptimeSeconds: 1,
      timestamp: new Date().toISOString(),
    });

    expect(result.success).toBe(false);
  });
});
