import { createApp } from "./app.js";
import { loadEnv } from "./config/env.js";
import { createLogger } from "./utils/logger.js";

const env = loadEnv();
const logger = createLogger(env.LOG_LEVEL);
const app = createApp(env, logger);

const server = app.listen(env.API_PORT, () => {
  logger.info("API server listening", { port: env.API_PORT, env: env.NODE_ENV });
});

function shutdown(signal: string): void {
  logger.info("Received shutdown signal", { signal });
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
