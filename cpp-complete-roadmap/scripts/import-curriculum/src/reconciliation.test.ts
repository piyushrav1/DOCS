import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CurriculumBundleSchema } from "@cpp-roadmap/curriculum";
import { describe, expect, it } from "vitest";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(currentDir, "../../..");
const generatedJsonPath = path.join(repoRoot, "packages/curriculum/data/v1.1.0.json");

function readLines(relPath: string): string[] {
  return fs.readFileSync(path.join(repoRoot, relPath), "utf8").replace(/\r\n/g, "\n").split("\n");
}

describe("Independent Source-to-JSON Reconciliation (Gate 2.5)", () => {
  const rawJson = fs.readFileSync(generatedJsonPath, "utf8");
  const bundle = CurriculumBundleSchema.parse(JSON.parse(rawJson));

  it("reconciles all 28 phases, titles, hours, and depends_on edges against raw Markdown", () => {
    const phaseFiles = fs
      .readdirSync(path.join(repoRoot, "phases"))
      .filter((f) => f.endsWith(".md"))
      .sort();

    expect(phaseFiles).toHaveLength(28);
    expect(bundle.phases).toHaveLength(28);

    const expectedEdges: Array<[string, string]> = [];

    for (const fileName of phaseFiles) {
      const rel = `phases/${fileName}`;
      const text = readLines(rel).join("\n");
      const fmMatch = /^---\n([\s\S]*?)\n---/.exec(text);
      expect(fmMatch).not.toBeNull();
      const fm = fmMatch?.[1] ?? "";

      const idMatch = /^id:\s*(phase-\d{2})\s*$/m.exec(fm);
      const titleMatch = /^title:\s*"(.+)"\s*$/m.exec(fm);
      const hoursMatch = /^estimated_hours:\s*"?([^"\n]+)"?\s*$/m.exec(fm);
      const depMatch = /^depends_on:\s*\[([^\]]*)\]\s*$/m.exec(fm);

      const phaseId = idMatch?.[1];
      const phaseTitle = titleMatch?.[1];
      expect(phaseId).toBeDefined();
      expect(phaseTitle).toBeDefined();

      const jsonPhase = bundle.phases.find((p) => p.stableId === phaseId);
      expect(jsonPhase).toBeDefined();
      expect(jsonPhase?.title).toBe(phaseTitle);
      expect(jsonPhase?.provenance.sourceFile).toBe(rel);
      expect(fs.existsSync(path.join(repoRoot, jsonPhase?.provenance.sourceFile ?? ""))).toBe(true);

      if (phaseId !== "phase-27") {
        expect(jsonPhase?.estimatedHours).toBe(Number(hoursMatch?.[1]));
      } else {
        expect(jsonPhase?.estimatedHours).toBe(0);
        expect(jsonPhase?.estimatedHoursLabel).toBe(hoursMatch?.[1]);
      }

      const rawDeps = Array.from((depMatch?.[1] ?? "").matchAll(/phase-\d{2}/g)).map((m) => m[0]);
      for (const dep of rawDeps) {
        expectedEdges.push([phaseId ?? "", dep]);
      }
    }

    const actualEdges = bundle.phaseDependencies
      .map((e) => `${e.phaseStableId}->${e.dependsOnPhaseStableId}`)
      .sort();
    const expectedEdgeStrings = expectedEdges.map(([a, b]) => `${a}->${b}`).sort();
    expect(actualEdges).toEqual(expectedEdgeStrings);
  });

  it("reconciles all 139 topics and 327 subtopics with exact IDs, titles, and hours", () => {
    const phaseFiles = fs
      .readdirSync(path.join(repoRoot, "phases"))
      .filter((f) => f.endsWith(".md"))
      .sort();

    const rawTopics: Array<{ id: string; title: string; hours: number; sourceFile: string }> = [];
    const rawSubtopics: Array<{ id: string; title: string; hours: number; sourceFile: string }> =
      [];

    for (const fileName of phaseFiles) {
      const rel = `phases/${fileName}`;
      for (const line of readLines(rel)) {
        const tm =
          /^####\s+\d+\.\d+\s+(.+?)\s+—\s+(\d+(?:\.\d+)?)\s+Hours.*?<!--\s*id:\s*(p\d{2}-t\d{2})\s*-->/.exec(
            line,
          );
        if (tm) {
          rawTopics.push({
            id: tm[3] ?? "",
            title: (tm[1] ?? "").trim(),
            hours: Number(tm[2]),
            sourceFile: rel,
          });
        }
        const sm =
          /^\| `(p\d{2}-t\d{2}-s\d{2})` \|\s*([^|]+?)\s*\|\s*[^|]+?\s*\|\s*([^|]+?)\s*\|/.exec(
            line,
          );
        if (sm) {
          const cleanTitle = (sm[2] ?? "")
            .replace(/`([^`]+)`/g, "$1")
            .replace(/\*\*([^*]+)\*\*/g, "$1")
            .replace(/\*([^*]+)\*/g, "$1")
            .trim();
          rawSubtopics.push({
            id: sm[1] ?? "",
            title: cleanTitle,
            hours: Number((sm[3] ?? "").trim()),
            sourceFile: rel,
          });
        }
      }
    }

    expect(rawTopics).toHaveLength(139);
    expect(rawSubtopics).toHaveLength(327);

    const jsonTopics = bundle.phases.flatMap((p) => p.topics);
    const jsonSubtopics = jsonTopics.flatMap((t) => t.subtopics);

    expect(jsonTopics).toHaveLength(139);
    expect(jsonSubtopics).toHaveLength(327);

    for (const rt of rawTopics) {
      const jt = jsonTopics.find((t) => t.stableId === rt.id);
      expect(jt).toBeDefined();
      expect(jt?.title).toBe(rt.title);
      expect(jt?.estimatedHours).toBe(rt.hours);
      expect(jt?.provenance.sourceFile).toBe(rt.sourceFile);
    }

    for (const rs of rawSubtopics) {
      const js = jsonSubtopics.find((s) => s.stableId === rs.id);
      expect(js).toBeDefined();
      expect(js?.title).toBe(rs.title);
      expect(js?.estimatedHours).toBe(rs.hours);
      expect(js?.provenance.sourceFile).toBe(rs.sourceFile);
    }
  });

  it("reconciles all 12 specializations, 39 projects/capstones, and 49 external resources", () => {
    const specFiles = fs
      .readdirSync(path.join(repoRoot, "specializations"))
      .filter((f) => f.endsWith(".md"))
      .sort();

    expect(specFiles).toHaveLength(12);
    expect(bundle.specializations).toHaveLength(12);

    for (const fileName of specFiles) {
      const rel = `specializations/${fileName}`;
      const text = readLines(rel).join("\n");
      const idMatch = /^id:\s*(spec-\d{2})\s*$/m.exec(text);
      const titleMatch = /^title:\s*"(.+)"\s*$/m.exec(text);
      const hoursMatch = /^estimated_hours:\s*(\d+(?:\.\d+)?)\s*$/m.exec(text);

      const spec = bundle.specializations.find((s) => s.stableId === idMatch?.[1]);
      expect(spec).toBeDefined();
      expect(spec?.title).toBe(titleMatch?.[1]);
      expect(spec?.estimatedHours).toBe(Number(hoursMatch?.[1]));
      expect(spec?.provenance.sourceFile).toBe(rel);
    }

    expect(bundle.projects).toHaveLength(39);
    for (const proj of bundle.projects) {
      expect(fs.existsSync(path.join(repoRoot, proj.provenance.sourceFile))).toBe(true);
    }

    const rawResourceUrls = readLines("CPP-Resources.md")
      .filter((line) => line.startsWith("|"))
      .map((line) => line.split("|").map((c) => c.trim()))
      .filter((cols) => cols.length >= 6 && /^https?:\/\//.test(cols[2] ?? ""))
      .map((cols) => cols[2] ?? "");

    expect(rawResourceUrls).toHaveLength(49);
    expect(bundle.resources).toHaveLength(49);
    expect(bundle.resources.map((r) => r.url)).toEqual(rawResourceUrls);
  });
});
