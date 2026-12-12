import { marked, type Token, type Tokens } from "marked";
import type {
  ExerciseRecord,
  PhaseRecord,
  ProjectRecord,
  SubtopicRecord,
  TopicRecord,
} from "@cpp-roadmap/curriculum";
import type { DiscoveredSourceFile } from "./discovery.js";
import {
  extractFrontmatter,
  normalizeDifficulty,
  normalizePriority,
  normalizeStage,
} from "./frontmatter.js";

export interface PhaseParseOutput {
  phases: PhaseRecord[];
  projects: ProjectRecord[];
  warnings: string[];
}

function stripHtmlComments(text: string): string {
  return text.replace(/<!--[\s\S]*?-->/g, "").trim();
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

function parseTopicHeading(
  rawText: string,
  phaseDifficulty: PhaseRecord["difficulty"],
  phasePriority: PhaseRecord["priority"],
): {
  code: string;
  title: string;
  estimatedHours: number;
  priority: PhaseRecord["priority"];
  stableId: string;
} | null {
  const idMatch = /<!--\s*id:\s*(p\d{2}-t\d{2})\s*-->/.exec(rawText);
  if (!idMatch) return null;
  const stableId = idMatch[1] ?? "";
  const clean = stripHtmlComments(rawText)
    .replace(/^#{1,6}\s+/, "")
    .trim();
  const headerMatch = /^(\d+\.\d+)\s+(.+?)\s+—\s+(\d+(?:\.\d+)?)\s+Hours(?:\s+(.+))?$/.exec(clean);
  if (!headerMatch) {
    throw new Error(`Malformed topic heading "${clean}" for ID ${stableId}`);
  }
  const code = headerMatch[1] ?? "";
  const title = (headerMatch[2] ?? "").trim();
  const estimatedHours = Number(headerMatch[3] ?? "0");
  const priorityTag = headerMatch[4] ?? "";
  let priority: PhaseRecord["priority"] = phasePriority;
  if (priorityTag.includes("Essential")) priority = "Essential";
  else if (priorityTag.includes("Recommended")) priority = "Recommended";
  else if (priorityTag.includes("Advanced")) priority = "Advanced";
  else if (priorityTag.includes("Optional")) priority = "Optional";
  void phaseDifficulty;
  return { code, title, estimatedHours, priority, stableId };
}

function extractListTexts(token: Token): string[] {
  if (token.type !== "list") return [];
  const listToken = token as Tokens.List;
  return listToken.items.map((item) => stripInlineMarkdown(item.text));
}

export function parsePhaseFiles(files: DiscoveredSourceFile[]): PhaseParseOutput {
  const phases: PhaseRecord[] = [];
  const projects: ProjectRecord[] = [];
  const warnings: string[] = [];

  for (const file of files) {
    const { data, body } = extractFrontmatter(file.content, file.relativePath);
    const stableId = String(data.id ?? "");
    if (!/^phase-\d{2}$/.test(stableId)) {
      throw new Error(`Invalid phase id "${stableId}" in ${file.relativePath}`);
    }
    const phaseNumber = Number(data.phase);
    const title = String(data.title ?? "").trim();
    const { stageNumber, stageTitle } = normalizeStage(data.stage, file.relativePath);
    const difficulty = normalizeDifficulty(data.difficulty, file.relativePath);
    const priority = normalizePriority(data.priority, file.relativePath);
    const rawHours = String(data.estimated_hours ?? "").trim();
    const parsedHours = Number(rawHours);
    const estimatedHours = phaseNumber === 27 && Number.isNaN(parsedHours) ? 0 : parsedHours;
    const estimatedHoursLabel = Number.isNaN(parsedHours) ? rawHours : null;
    if (Number.isNaN(estimatedHours)) {
      throw new Error(`Invalid estimated_hours "${rawHours}" in ${file.relativePath}`);
    }
    const prerequisitesText = String(data.prerequisites ?? "").trim();

    const rawDependsOn = Array.isArray(data.depends_on) ? data.depends_on : [];
    const dependsOnPhaseIds = rawDependsOn
      .map((entry) => String(entry).trim())
      .filter((entry) => /^phase-\d{2}$/.test(entry));

    const learningOutcomes = Array.isArray(data.learning_outcomes)
      ? data.learning_outcomes.map((item) => String(item).trim()).filter(Boolean)
      : [];

    const parallelMatch = /^- \*\*Parallelizable With:\*\*\s*(.+)$/m.exec(body);
    const parallelizableWithPhaseNumbers = parallelMatch
      ? Array.from((parallelMatch[1] ?? "").matchAll(/Phase\s+(\d+)/g)).map((m) => Number(m[1]))
      : [];

    const tokens = marked.lexer(body);
    const topics: TopicRecord[] = [];
    const exercises: ExerciseRecord[] = [];

    let currentTopic: TopicRecord | null = null;
    let currentSection = "";
    let topicDescriptionLines: string[] = [];
    const completionCriteria: string[] = [];
    let methodology: string | null = null;
    let resourcesSummary: string | null = null;
    let miniProjectNotes: string | null = null;

    const flushTopic = () => {
      if (!currentTopic) return;
      if (topicDescriptionLines.length > 0) {
        currentTopic.description = topicDescriptionLines.join("\n");
      }
      topics.push(currentTopic);
      currentTopic = null;
      topicDescriptionLines = [];
    };

    for (const token of tokens) {
      if (token.type === "heading") {
        const heading = token as Tokens.Heading;
        const cleanHeading = stripHtmlComments(heading.text);

        if (heading.depth === 4) {
          const parsedTopic = parseTopicHeading(heading.raw, difficulty, priority);
          if (parsedTopic) {
            flushTopic();
            currentSection = `topic:${parsedTopic.stableId}`;
            currentTopic = {
              stableId: parsedTopic.stableId,
              phaseStableId: stableId,
              code: parsedTopic.code,
              title: parsedTopic.title,
              difficulty,
              priority: parsedTopic.priority,
              estimatedHours: parsedTopic.estimatedHours,
              description: null,
              learningOutcomes: [],
              completionCriteria: [],
              subtopics: [],
              orderIndex: topics.length,
              provenance: {
                sourceFile: file.relativePath,
                sourceHeading: cleanHeading,
              },
            };
            continue;
          }
        }

        if (heading.depth === 3) {
          flushTopic();
          currentSection = cleanHeading;
          continue;
        }
      }

      if (currentTopic && token.type === "list") {
        const bullets = extractListTexts(token);
        topicDescriptionLines.push(...bullets);
        continue;
      }

      if (currentTopic && token.type === "table") {
        const table = token as Tokens.Table;
        for (const row of table.rows) {
          const idCell = (row[0]?.text ?? "").trim();
          const idMatch = /^`(p\d{2}-t\d{2}-s\d{2})`$/.exec(idCell);
          if (!idMatch) continue;
          const subId = idMatch[1] ?? "";
          const subTitle = stripInlineMarkdown(row[1]?.text ?? "");
          const workType = stripInlineMarkdown(row[2]?.text ?? "");
          const hoursRaw = stripInlineMarkdown(row[3]?.text ?? "");
          const subHours = Number(hoursRaw);
          if (!subTitle || !workType || Number.isNaN(subHours)) {
            throw new Error(`Malformed subtopic row ${subId} in ${file.relativePath}`);
          }
          const subtopic: SubtopicRecord = {
            stableId: subId,
            topicStableId: currentTopic.stableId,
            title: subTitle,
            workType,
            estimatedHours: subHours,
            orderIndex: currentTopic.subtopics.length,
            provenance: {
              sourceFile: file.relativePath,
              sourceHeading: currentTopic.provenance.sourceHeading,
            },
          };
          currentTopic.subtopics.push(subtopic);
        }
        continue;
      }

      if (!currentTopic && token.type === "list") {
        const bullets = extractListTexts(token);
        if (currentSection.includes("Practical Exercises")) {
          for (const bullet of bullets) {
            if (bullet.startsWith("Exercises:")) {
              exercises.push({
                stableId: `${stableId}-ex-${exercises.length + 1}`,
                phaseStableId: stableId,
                topicStableId: null,
                kind: "CODING",
                prompt: bullet.replace(/^Exercises:\s*/, "").trim(),
                isAuthoritative: true,
                provenance: {
                  sourceFile: file.relativePath,
                  sourceHeading: currentSection,
                },
              });
            } else if (bullet.startsWith("Mini-Project:")) {
              miniProjectNotes = bullet.replace(/^Mini-Project:\s*/, "").trim();
            }
          }
        } else if (currentSection.includes("Expected Learning Outcomes")) {
          for (const bullet of bullets) {
            if (bullet.startsWith("Checkpoint:") || bullet.startsWith("Outcomes:")) {
              completionCriteria.push(bullet);
            }
          }
        } else if (currentSection.includes("Recommended Resources")) {
          for (const bullet of bullets) {
            if (bullet.startsWith("Resources:")) {
              resourcesSummary = bullet.replace(/^Resources:\s*/, "").trim();
            } else if (bullet.startsWith("Methodology:")) {
              methodology = bullet.replace(/^Methodology:\s*/, "").trim();
            }
          }
        }
      }
    }

    flushTopic();

    // Extract Core & Portfolio Projects (23 phases in 02..25 excluding 10 + 4 projects in Phase 26 = 27)
    if (phaseNumber === 26) {
      for (const topic of topics) {
        projects.push({
          stableId: `proj-${topic.stableId}`,
          title: topic.title,
          kind: "PORTFOLIO_PROJECT",
          phaseStableId: stableId,
          specializationStableId: null,
          difficulty: topic.difficulty,
          estimatedHours: topic.estimatedHours,
          description: topic.description,
          milestones: topic.subtopics.map((s) => s.title),
          provenance: topic.provenance,
        });
      }
    } else if (phaseNumber >= 2 && phaseNumber <= 25 && phaseNumber !== 10) {
      const projectSubtopics = topics.flatMap((t) =>
        t.subtopics.filter((s) => s.workType.toLowerCase() === "project"),
      );
      const totalProjHours = projectSubtopics.reduce((acc, s) => acc + s.estimatedHours, 0);
      let projectTitle = projectSubtopics.map((s) => s.title).join(" & ");
      if (miniProjectNotes) {
        const starMatch = /^\*([^*]+)\*/.exec(miniProjectNotes);
        if (starMatch?.[1]) {
          projectTitle = starMatch[1].trim();
        }
      }
      if (!projectTitle) {
        warnings.push(`No project title found for ${file.relativePath}`);
      } else {
        projects.push({
          stableId: `proj-${stableId}`,
          title: projectTitle,
          kind: "CORE_MINI_PROJECT",
          phaseStableId: stableId,
          specializationStableId: null,
          difficulty,
          estimatedHours: totalProjHours > 0 ? totalProjHours : null,
          description: miniProjectNotes,
          milestones: projectSubtopics.map((s) => s.title),
          provenance: {
            sourceFile: file.relativePath,
            sourceHeading: "Practical Exercises & Mini-Project",
          },
        });
      }
    }

    phases.push({
      stableId,
      phaseNumber,
      title,
      stageNumber,
      stageTitle,
      difficulty,
      priority,
      estimatedHours,
      estimatedHoursLabel,
      prerequisitesText,
      dependsOnPhaseIds,
      parallelizableWithPhaseNumbers,
      learningOutcomes,
      completionCriteria,
      methodology,
      resourcesSummary,
      miniProjectNotes,
      topics,
      exercises,
      provenance: {
        sourceFile: file.relativePath,
        sourceHeading: `Phase ${phaseNumber}: ${title}`,
      },
    });
  }

  phases.sort((a, b) => a.phaseNumber - b.phaseNumber);
  return { phases, projects, warnings };
}
