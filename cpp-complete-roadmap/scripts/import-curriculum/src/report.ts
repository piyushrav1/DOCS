import type { CurriculumBundle } from "@cpp-roadmap/curriculum";

export interface ImportReportData {
  curriculumVersion: string;
  sourceFilesDiscovered: {
    phases: number;
    specializations: number;
    resources: number;
  };
  counts: CurriculumBundle["counts"];
  sourceFingerprintSha256: string;
  generatedJsonSha256: string;
  warnings: string[];
  errors: string[];
  invariantsPassed: boolean;
}

export function formatImportReportMarkdown(report: ImportReportData): string {
  const lines = [
    `# Curriculum Import Report — v${report.curriculumVersion}`,
    "",
    `- **Invariants Passed:** ${report.invariantsPassed ? "YES" : "NO"}`,
    `- **Source Fingerprint (SHA-256):** \`${report.sourceFingerprintSha256}\``,
    `- **Generated JSON Checksum (SHA-256):** \`${report.generatedJsonSha256}\``,
    "",
    "## Discovered Source Files",
    `- Phase files: ${report.sourceFilesDiscovered.phases}`,
    `- Specialization files: ${report.sourceFilesDiscovered.specializations}`,
    `- Resource files: ${report.sourceFilesDiscovered.resources}`,
    "",
    "## Imported Counts & Invariants",
    "| Metric | Value |",
    "|---|---:|",
    `| Phases | ${report.counts.phases} |`,
    `| Specializations | ${report.counts.specializations} |`,
    `| Topics | ${report.counts.topics} |`,
    `| Subtopics | ${report.counts.subtopics} |`,
    `| Core learning hours | ${report.counts.coreHours.toFixed(1)} |`,
    `| Projects and capstones | ${report.counts.projectsAndCapstones} |`,
    `| Resources | ${report.counts.resources} |`,
    "",
    `## Warnings (${report.warnings.length})`,
    ...(report.warnings.length > 0 ? report.warnings.map((w) => `- ${w}`) : ["- None"]),
    "",
    `## Errors (${report.errors.length})`,
    ...(report.errors.length > 0 ? report.errors.map((e) => `- ${e}`) : ["- None"]),
    "",
  ];
  return lines.join("\n");
}
