import { marked, type Tokens } from "marked";
import type { ResourceRecord } from "@cpp-roadmap/curriculum";
import type { DiscoveredSourceFile } from "./discovery.js";

function cleanText(raw: string): string {
  return raw
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

export function parseResourcesFile(file: DiscoveredSourceFile): ResourceRecord[] {
  const tokens = marked.lexer(file.content);
  const resources: ResourceRecord[] = [];
  let currentCategory = "General";
  let index = 0;

  for (const token of tokens) {
    if (token.type === "heading") {
      const heading = token as Tokens.Heading;
      if (heading.depth === 2) {
        currentCategory = heading.text.replace(/^\d+\.\s*/, "").trim();
      }
      continue;
    }

    if (token.type === "table") {
      const table = token as Tokens.Table;
      for (const row of table.rows) {
        if (row.length < 5) continue;
        const title = cleanText(row[0]?.text ?? "");
        const url = (row[1]?.text ?? "").trim();
        const teaches = cleanText(row[2]?.text ?? "");
        const recommendedStage = cleanText(row[3]?.text ?? "");
        const cost = cleanText(row[4]?.text ?? "");

        if (!title || !/^https?:\/\//.test(url)) {
          continue;
        }
        index += 1;
        resources.push({
          stableId: `res-${String(index).padStart(3, "0")}`,
          title,
          url,
          category: currentCategory,
          teaches,
          recommendedStage,
          cost,
          attribution: `Third-party resource referenced in ${file.relativePath}`,
          provenance: {
            sourceFile: file.relativePath,
            sourceHeading: currentCategory,
          },
        });
      }
    }
  }

  return resources;
}
