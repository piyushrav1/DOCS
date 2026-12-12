import type { ProjectRecord, SpecializationRecord } from "@cpp-roadmap/curriculum";
import type { DiscoveredSourceFile } from "./discovery.js";
import { extractFrontmatter, normalizeDifficulty, normalizePriority } from "./frontmatter.js";

export interface SpecializationParseOutput {
  specializations: SpecializationRecord[];
  capstones: ProjectRecord[];
}

export function parseSpecializationFiles(files: DiscoveredSourceFile[]): SpecializationParseOutput {
  const specializations: SpecializationRecord[] = [];
  const capstones: ProjectRecord[] = [];

  for (const file of files) {
    const { data, body } = extractFrontmatter(file.content, file.relativePath);
    const stableId = String(data.id ?? "").trim();
    if (!/^spec-\d{2}$/.test(stableId)) {
      throw new Error(`Invalid specialization id "${stableId}" in ${file.relativePath}`);
    }

    const trackNumber = Number(data.track);
    const title = String(data.title ?? "").trim();
    const stageTitle = String(data.stage ?? "7. Specialization").trim();
    const difficulty = normalizeDifficulty(data.difficulty, file.relativePath);
    const priority = normalizePriority(data.priority, file.relativePath);
    const estimatedHours = Number(data.estimated_hours);
    const prerequisitesText = String(data.prerequisites ?? "").trim();

    const referencedCorePhaseNumbers = Array.from(prerequisitesText.matchAll(/\b(\d{1,2})\b/g))
      .map((m) => Number(m[1]))
      .filter((n) => n >= 0 && n <= 27);

    const topicsLineMatch = /^- \*\*Topics:\*\*\s*(.+)$/m.exec(body);
    const topicsRaw = (topicsLineMatch?.[1] ?? "").trim();
    const topicSegments = topicsRaw
      ? topicsRaw
          .split(",")
          .map((part) => part.trim())
          .filter(Boolean)
      : [];

    const topics = topicSegments.map((segment, index) => {
      const hoursMatch = /\((\d+(?:\.\d+)?)h\)\s*\.?$/.exec(segment);
      const cleanTitle = segment
        .replace(/\(\d+(?:\.\d+)?h\)\s*\.?$/, "")
        .replace(/\.$/, "")
        .trim();
      return {
        stableId: `${stableId}-t${String(index + 1).padStart(2, "0")}`,
        specializationStableId: stableId,
        title: cleanTitle,
        estimatedHours: hoursMatch ? Number(hoursMatch[1]) : null,
        sharedCorePhaseNumbers: [],
        orderIndex: index,
      };
    });

    const capstoneMatch =
      /^- \*\*Capstone\s*\((?:included in\s+)?(\d+(?:\.\d+)?)h\):\*\*\s*(.+)$/m.exec(body);
    if (!capstoneMatch) {
      throw new Error(`Missing Capstone line in ${file.relativePath}`);
    }
    const capstoneHours = Number(capstoneMatch[1] ?? "0");
    const capstoneTitle = (capstoneMatch[2] ?? "")
      .replace(/^\*|\*\.?$/g, "")
      .replace(/\.$/, "")
      .trim();

    const resourcesMatch = /^- \*\*Resources:\*\*\s*(.+)$/m.exec(body);
    const resourcesSummary = resourcesMatch?.[1] ? resourcesMatch[1].trim() : null;

    specializations.push({
      stableId,
      trackNumber,
      title,
      stageTitle,
      difficulty,
      priority,
      estimatedHours,
      estimatedHoursLabel: null,
      prerequisitesText,
      referencedCorePhaseNumbers: Array.from(new Set(referencedCorePhaseNumbers)).sort(
        (a, b) => a - b,
      ),
      topics,
      resourcesSummary,
      provenance: {
        sourceFile: file.relativePath,
        sourceHeading: `Track ${trackNumber}: ${title}`,
      },
    });

    capstones.push({
      stableId: `proj-${stableId}`,
      title: capstoneTitle,
      kind: "SPECIALIZATION_CAPSTONE",
      phaseStableId: null,
      specializationStableId: stableId,
      difficulty,
      estimatedHours: capstoneHours,
      description: `Capstone project for Track ${trackNumber}: ${title}`,
      milestones: [`Complete core track topics for ${title}`, `Implement ${capstoneTitle}`],
      provenance: {
        sourceFile: file.relativePath,
        sourceHeading: "Curriculum & Capstone",
      },
    });
  }

  specializations.sort((a, b) => a.trackNumber - b.trackNumber);
  return { specializations, capstones };
}
