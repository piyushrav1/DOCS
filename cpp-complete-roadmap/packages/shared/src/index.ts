import { z } from "zod";

export const CURRICULUM_VERSION = "1.1.0" as const;

export const HealthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.string(),
  curriculumVersion: z.string(),
  environment: z.string(),
  uptimeSeconds: z.number().nonnegative(),
  timestamp: z.string().datetime(),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.array(z.string()).optional(),
  }),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

export * from "./api.js";
