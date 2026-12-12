import crypto from "node:crypto";
import type { CurriculumBundle } from "@cpp-roadmap/curriculum";

export function serializeCurriculumDeterministic(bundle: CurriculumBundle): {
  json: string;
  sha256: string;
} {
  const json = `${JSON.stringify(bundle, null, 2)}\n`;
  const sha256 = crypto.createHash("sha256").update(json, "utf8").digest("hex");
  return { json, sha256 };
}
