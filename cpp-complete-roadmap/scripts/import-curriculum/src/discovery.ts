import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export interface DiscoveredSourceFile {
  relativePath: string;
  absolutePath: string;
  content: string;
}

export interface DiscoveredCurriculumSources {
  repoRoot: string;
  phaseFiles: DiscoveredSourceFile[];
  specializationFiles: DiscoveredSourceFile[];
  resourcesFile: DiscoveredSourceFile;
  sourceFingerprintSha256: string;
}

function readNormalizedUtf8(filePath: string): string {
  return fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
}

export function discoverCurriculumSources(repoRoot: string): DiscoveredCurriculumSources {
  const phasesDir = path.join(repoRoot, "phases");
  const specsDir = path.join(repoRoot, "specializations");
  const resourcesPath = path.join(repoRoot, "CPP-Resources.md");

  if (!fs.existsSync(phasesDir)) {
    throw new Error(`Missing phases directory at ${phasesDir}`);
  }
  if (!fs.existsSync(specsDir)) {
    throw new Error(`Missing specializations directory at ${specsDir}`);
  }
  if (!fs.existsSync(resourcesPath)) {
    throw new Error(`Missing CPP-Resources.md at ${resourcesPath}`);
  }

  const phaseFileNames = fs
    .readdirSync(phasesDir)
    .filter((name) => name.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  const specFileNames = fs
    .readdirSync(specsDir)
    .filter((name) => name.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  const phaseFiles: DiscoveredSourceFile[] = phaseFileNames.map((name) => {
    const abs = path.join(phasesDir, name);
    return {
      relativePath: `phases/${name}`,
      absolutePath: abs,
      content: readNormalizedUtf8(abs),
    };
  });

  const specializationFiles: DiscoveredSourceFile[] = specFileNames.map((name) => {
    const abs = path.join(specsDir, name);
    return {
      relativePath: `specializations/${name}`,
      absolutePath: abs,
      content: readNormalizedUtf8(abs),
    };
  });

  const resourcesFile: DiscoveredSourceFile = {
    relativePath: "CPP-Resources.md",
    absolutePath: resourcesPath,
    content: readNormalizedUtf8(resourcesPath),
  };

  const hash = crypto.createHash("sha256");
  for (const file of [...phaseFiles, ...specializationFiles, resourcesFile]) {
    hash.update(file.relativePath);
    hash.update("\n");
    hash.update(file.content);
    hash.update("\n");
  }

  return {
    repoRoot,
    phaseFiles,
    specializationFiles,
    resourcesFile,
    sourceFingerprintSha256: hash.digest("hex"),
  };
}
