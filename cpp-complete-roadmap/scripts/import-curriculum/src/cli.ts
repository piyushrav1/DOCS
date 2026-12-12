import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(currentDir, "../../..");
const phasesDir = path.join(repoRoot, "phases");
const specsDir = path.join(repoRoot, "specializations");

const phaseFiles = fs.existsSync(phasesDir)
  ? fs.readdirSync(phasesDir).filter((f) => f.endsWith(".md"))
  : [];
const specFiles = fs.existsSync(specsDir)
  ? fs.readdirSync(specsDir).filter((f) => f.endsWith(".md"))
  : [];

console.log(
  `[import-curriculum] Discovered ${phaseFiles.length} phase files and ${specFiles.length} specialization files. Full import & seed pipeline is scheduled for Gate 2.`,
);
