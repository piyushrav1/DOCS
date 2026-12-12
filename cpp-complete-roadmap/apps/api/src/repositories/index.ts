import type { AppEnv } from "../config/env.js";
import type { Logger } from "../utils/logger.js";
import type { CurriculumRepository } from "./CurriculumRepository.js";
import { JsonCurriculumRepository } from "./JsonCurriculumRepository.js";

export function createCurriculumRepository(env: AppEnv, logger: Logger): CurriculumRepository {
  if (env.CURRICULUM_DATA_SOURCE === "prisma") {
    throw new Error(
      "CURRICULUM_DATA_SOURCE=prisma is not available until a PostgreSQL 16 instance is running and migrated. Use CURRICULUM_DATA_SOURCE=json.",
    );
  }

  const repository = JsonCurriculumRepository.fromFile(
    env.CURRICULUM_VERSION,
    env.CURRICULUM_JSON_PATH,
  );
  logger.info("Curriculum repository initialized", {
    dataSource: repository.getDataSourceName(),
    curriculumVersion: repository.getVersion(),
  });
  return repository;
}
