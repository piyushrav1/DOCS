import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { runCurriculumImport } from "./importer.js";
import { formatImportReportMarkdown, type ImportReportData } from "./report.js";
import { seedCurriculumBundle } from "./seed.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(currentDir, "../../..");
const args = process.argv.slice(2);
const modeArg = args.find((arg) => arg.startsWith("--mode=")) ?? "--mode=import";
const mode = modeArg.split("=")[1] ?? "import";
const checkOnly = args.includes("--check");

const dataDir = path.join(repoRoot, "packages/curriculum/data");
const jsonPath = path.join(dataDir, "v1.1.0.json");
const reportJsonPath = path.join(dataDir, "v1.1.0.import-report.json");
const reportMdPath = path.join(dataDir, "v1.1.0.import-report.md");

async function main() {
  const result = runCurriculumImport(repoRoot);

  if (mode === "import") {
    if (checkOnly) {
      if (!fs.existsSync(jsonPath)) {
        throw new Error(`--check failed: missing generated file ${jsonPath}`);
      }
      const existing = fs.readFileSync(jsonPath, "utf8").replace(/\r\n/g, "\n");
      if (existing !== result.json) {
        throw new Error(`--check failed: ${jsonPath} is out of date with source Markdown files.`);
      }
      console.log(
        `[import-curriculum] CHECK PASSED: ${jsonPath} matches source (sha256=${result.jsonSha256})`,
      );
      return;
    }

    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(jsonPath, result.json, "utf8");

    const reportData: ImportReportData = {
      curriculumVersion: result.bundle.curriculumVersion,
      sourceFilesDiscovered: result.discoveredCounts,
      counts: result.bundle.counts,
      sourceFingerprintSha256: result.bundle.sourceFingerprintSha256,
      generatedJsonSha256: result.jsonSha256,
      warnings: result.warnings,
      errors: [],
      invariantsPassed: true,
    };

    fs.writeFileSync(reportJsonPath, `${JSON.stringify(reportData, null, 2)}\n`, "utf8");
    fs.writeFileSync(reportMdPath, formatImportReportMarkdown(reportData), "utf8");

    console.log(
      `[import-curriculum] Imported v${result.bundle.curriculumVersion}: ${result.bundle.counts.phases} phases, ${result.bundle.counts.specializations} specs, ${result.bundle.counts.topics} topics, ${result.bundle.counts.subtopics} subtopics, ${result.bundle.counts.coreHours.toFixed(1)}h core, ${result.bundle.counts.projectsAndCapstones} projects, ${result.bundle.counts.resources} resources (sha256=${result.jsonSha256})`,
    );
    return;
  }

  if (mode === "seed") {
    const prisma = new PrismaClient();
    try {
      const verification = await seedCurriculumBundle(prisma, result.bundle, result.jsonSha256);
      console.log("[import-curriculum] Seed verified:", JSON.stringify(verification));
    } finally {
      await prisma.$disconnect();
    }
    return;
  }

  throw new Error(`Unsupported mode "${mode}". Use --mode=import or --mode=seed.`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
