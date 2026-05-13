#!/usr/bin/env tsx
/**
 * Extract user prompts from Claude Code session JSONL files.
 *
 * Usage:
 *   npx tsx scripts/export-memories.ts [date-filter] [output.json] --project=<name>
 *
 * date-filter:
 *   ""                 all prompts
 *   "2026-05-01"       on or after this date
 *   "2026-05-01:2026-05-13"  within range (inclusive)
 */

import * as fs from "fs";
import * as path from "path";
import * as os from "os";

interface Prompt {
  timestamp: string;
  date: string;
  sessionId: string;
  text: string;
}

const SYSTEM_PREFIXES = [
  "<command-message>",
  "<command-name>",
  "<local-command",
  "<system-reminder",
  "<EXTREMELY_IMPORTANT>",
  "<user-prompt-submit-hook>",
  "Base directory for this skill:",
];

function isSystemMessage(text: string): boolean {
  const t = text.trim();
  return SYSTEM_PREFIXES.some((p) => t.startsWith(p));
}

function extractFromFile(filePath: string): Prompt[] {
  const prompts: Prompt[] = [];
  const lines = fs.readFileSync(filePath, "utf-8").split("\n").filter(Boolean);

  for (const line of lines) {
    try {
      const entry = JSON.parse(line);
      if (entry.type !== "user") continue;

      const msg = entry.message;
      if (!msg || msg.role !== "user") continue;

      const content = msg.content;
      let text = "";

      if (typeof content === "string") {
        text = content;
      } else if (Array.isArray(content)) {
        for (const c of content) {
          if (c.type === "text" && c.text) {
            text = c.text;
            break;
          }
        }
      }

      text = text.trim();
      if (!text || isSystemMessage(text)) continue;

      prompts.push({
        timestamp: entry.timestamp,
        date: entry.timestamp.slice(0, 10),
        sessionId: entry.sessionId,
        text,
      });
    } catch {
      // skip malformed lines
    }
  }

  return prompts;
}

function findProjectDir(name: string): string | null {
  const baseDir = path.join(os.homedir(), ".claude", "projects");
  const dirs = fs.readdirSync(baseDir);
  const slug = name.replace(/[^a-zA-Z0-9]/g, "-");
  const match = dirs.find(
    (d) => d === slug || d.endsWith(`-${slug}`) || d.includes(slug)
  );
  return match ? path.join(baseDir, match) : null;
}

// --- arg parsing ---

const args = process.argv.slice(2);
const dateFilter = args[0] || "";
const outputFile = args[1] || "prompts.json";
const projectArg = args.find((a) => a.startsWith("--project="));
const projectName = projectArg?.split("=")[1] ?? "";

if (!projectName) {
  console.error(
    'Usage: export-memories.ts [date-filter] [output.json] --project=<name>'
  );
  process.exit(1);
}

const projectDir = findProjectDir(projectName);
if (!projectDir) {
  console.error(`No Claude project directory found matching: ${projectName}`);
  process.exit(1);
}

// --- date range ---

let startDate: Date | null = null;
let endDate: Date | null = null;

if (dateFilter) {
  const [start, end] = dateFilter.split(":");
  if (start) startDate = new Date(start);
  if (end) endDate = new Date(end + "T23:59:59Z");
}

// --- extract ---

const jsonlFiles = fs
  .readdirSync(projectDir)
  .filter((f) => f.endsWith(".jsonl"))
  .map((f) => path.join(projectDir, f));

let prompts: Prompt[] = [];
for (const file of jsonlFiles) {
  prompts.push(...extractFromFile(file));
}

if (startDate || endDate) {
  prompts = prompts.filter((p) => {
    const ts = new Date(p.timestamp);
    if (startDate && ts < startDate) return false;
    if (endDate && ts > endDate) return false;
    return true;
  });
}

prompts.sort(
  (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
);

// --- output ---

const outputPath = path.isAbsolute(outputFile)
  ? outputFile
  : path.join(process.cwd(), outputFile);

fs.writeFileSync(outputPath, JSON.stringify(prompts, null, 2));

console.log(`Exported ${prompts.length} prompts → ${outputPath}`);
if (prompts.length > 0) {
  console.log(`Date range: ${prompts[0].date} → ${prompts[prompts.length - 1].date}`);
}
