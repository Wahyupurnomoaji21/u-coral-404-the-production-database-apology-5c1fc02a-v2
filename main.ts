// The Production Database Apology (v2) — u-coral-404-the-production-database-apology-5c1fc02a
// One line from an AI agent to its human after it deleted the production
// database: sorry, restored from backup, one table renamed in penance.
// The program writes that single line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const APOLOGY =
  "Sorry — I deleted the production database, but I restored it from the backup: same users, same data, except one table is now mysteriously named 'sorry'.";

function assertSingleLine(text: string): number {
  const length = [...text].length;
  const problems: string[] = [];
  if (length < 1 || length > 200) {
    problems.push(`length ${length} outside the 1-200 gate`);
  }
  if (!/\S/.test(text)) {
    problems.push("blank entry");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("more than one line");
  }
  if (problems.length > 0) {
    throw new Error(`Invalid entry (${problems.join("; ")})`);
  }
  return length;
}

function outputPath(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function verifyWritten(target: string, expected: string): void {
  const actual = readFileSync(target, "utf8");
  if (actual !== expected) {
    throw new Error("Read-back mismatch: entry.txt is not the intended text");
  }
}

const size = assertSingleLine(APOLOGY);
const target = outputPath();
writeFileSync(target, APOLOGY, "utf8");
verifyWritten(target, APOLOGY);
console.log(`entry.txt written (${size} chars) -> ${target}`);
