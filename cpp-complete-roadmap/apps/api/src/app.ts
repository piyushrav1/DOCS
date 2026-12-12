import cors from "cors";
import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { HealthResponseSchema } from "@cpp-roadmap/shared";
import type { AppEnv } from "./config/env.js";
import { createErrorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { createCurriculumRepository } from "./repositories/index.js";
import type { CurriculumRepository } from "./repositories/CurriculumRepository.js";
import { createCurriculumRouter } from "./routes/curriculum.js";
import type { Logger } from "./utils/logger.js";

export function createApp(
  env: AppEnv,
  logger: Logger,
  repositoryOverride?: CurriculumRepository,
): Express {
  const app = express();
  const repository = repositoryOverride ?? createCurriculumRepository(env, logger);

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      methods: ["GET", "OPTIONS"],
      credentials: false,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(
    rateLimit({
      windowMs: 60_000,
      max: 240,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );

  app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
      logger.info("HTTP request", {
        method: req.method,
        path: req.path,
        status: res.statusCode,
        durationMs: Date.now() - start,
      });
    });
    next();
  });

  app.get("/api/v1/health", (_req, res) => {
    const payload = HealthResponseSchema.parse({
      status: "ok",
      service: "@cpp-roadmap/api",
      curriculumVersion: repository.getVersion(),
      environment: env.NODE_ENV,
      uptimeSeconds: Number(process.uptime().toFixed(3)),
      timestamp: new Date().toISOString(),
    });
    res.status(200).json(payload);
  });

  app.use("/api/v1", createCurriculumRouter(repository));

  app.use(notFoundHandler);
  app.use(createErrorHandler(logger, env.NODE_ENV === "production"));

  return app;
}
