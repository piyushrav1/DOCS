import type { CurriculumBundle } from "@cpp-roadmap/curriculum";
import { discoverCurriculumSources } from "./discovery.js";
import { parsePhaseFiles } from "./phases.js";
import { parseResourcesFile } from "./resources.js";
import { serializeCurriculumDeterministic } from "./serialize.js";
import { parseSpecializationFiles } from "./specializations.js";
import { buildAndValidateBundle } from "./validate.js";

export interface ImportRunResult {
  bundle: CurriculumBundle;
  json: string;
  jsonSha256: string;
  warnings: string[];
  discoveredCounts: {
    phases: number;
    specializations: number;
    resources: number;
  };
}

export function runCurriculumImport(repoRoot: string): ImportRunResult {
  const sources = discoverCurriculumSources(repoRoot);
  const phaseOutput = parsePhaseFiles(sources.phaseFiles);
  const specOutput = parseSpecializationFiles(sources.specializationFiles);
  const resources = parseResourcesFile(sources.resourcesFile);

  const allProjects = [...phaseOutput.projects, ...specOutput.capstones];
  const bundle = buildAndValidateBundle({
    sourceFingerprintSha256: sources.sourceFingerprintSha256,
    phases: phaseOutput.phases,
    specializations: specOutput.specializations,
    projects: allProjects,
    resources,
  });

  const { json, sha256 } = serializeCurriculumDeterministic(bundle);

  return {
    bundle,
    json,
    jsonSha256: sha256,
    warnings: phaseOutput.warnings,
    discoveredCounts: {
      phases: sources.phaseFiles.length,
      specializations: sources.specializationFiles.length,
      resources: 1,
    },
  };
}
