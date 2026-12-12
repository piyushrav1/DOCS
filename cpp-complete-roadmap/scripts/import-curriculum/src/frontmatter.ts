import { parse as parseYaml } from "yaml";
import type { Difficulty, Priority } from "@cpp-roadmap/curriculum";

export interface ParsedFrontmatter {
  data: Record<string, unknown>;
  body: string;
}

export function extractFrontmatter(markdown: string, sourceFile: string): ParsedFrontmatter {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(markdown);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${sourceFile}`);
  }
  const rawYaml = match[1] ?? "";
  const body = match[2] ?? "";
  const parsed: unknown = parseYaml(rawYaml);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Invalid YAML frontmatter object in ${sourceFile}`);
  }
  return {
    data: parsed as Record<string, unknown>,
    body,
  };
}

export function normalizeDifficulty(raw: unknown, sourceFile: string): Difficulty {
  if (typeof raw !== "string") {
    throw new Error(`Missing difficulty in ${sourceFile}`);
  }
  const val = raw.trim();
  if (
    val === "Beginner" ||
    val === "Intermediate" ||
    val === "Advanced" ||
    val === "Expert" ||
    val === "Specialization"
  ) {
    return val;
  }
  throw new Error(`Invalid difficulty "${val}" in ${sourceFile}`);
}

export function normalizePriority(raw: unknown, sourceFile: string): Priority {
  if (typeof raw !== "string") {
    throw new Error(`Missing priority in ${sourceFile}`);
  }
  if (raw.includes("Essential")) return "Essential";
  if (raw.includes("Recommended")) return "Recommended";
  if (raw.includes("Advanced")) return "Advanced";
  if (raw.includes("Optional")) return "Optional";
  throw new Error(`Invalid priority "${raw}" in ${sourceFile}`);
}

export function normalizeStage(
  raw: unknown,
  sourceFile: string,
): {
  stageNumber: number;
  stageTitle: string;
} {
  if (typeof raw !== "string") {
    throw new Error(`Missing stage in ${sourceFile}`);
  }
  const trimmed = raw.trim();
  const m = /^(\d+)\.\s*(.+)$/.exec(trimmed);
  if (!m) {
    throw new Error(`Invalid stage format "${trimmed}" in ${sourceFile}`);
  }
  return {
    stageNumber: Number(m[1]),
    stageTitle: trimmed,
  };
}
