import request from "supertest";
import { describe, expect, it } from "vitest";
import { HealthResponseSchema } from "@cpp-roadmap/shared";
import { createApp } from "./app.js";
import { loadEnv } from "./config/env.js";
import { createLogger } from "./utils/logger.js";

describe("GET /api/v1/health", () => {
  const env = loadEnv({ NODE_ENV: "test", LOG_LEVEL: "error" });
  const app = createApp(env, createLogger("error"));

  it("returns 200 with a valid HealthResponse payload", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    const parsed = HealthResponseSchema.safeParse(response.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.curriculumVersion).toBe("1.1.0");
      expect(parsed.data.service).toBe("@cpp-roadmap/api");
    }
  });

  it("returns 404 JSON envelope for unknown routes", async () => {
    const response = await request(app).get("/api/v1/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "The requested endpoint does not exist.",
      },
    });
  });
});
