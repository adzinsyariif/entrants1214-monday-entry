// Entrants campaign entry: hand the grader the list of sponsor bounties.
//
// The whole job of this program is to copy BOUNTY.json from beside this
// script into the grader's output folder, byte for byte. The house reads
// that list, looks each named bounty up in its own database, and scores
// the entry on the distinct people those bounties drew in. Nothing this
// program prints or writes beyond the copy counts, so it stays quiet on
// success and only speaks up when something is wrong.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where BOUNTY.json lives: next to this script, resolved from the script's
// own location so the program works no matter which folder the grader
// launches it from. MAKEFUN_BOT_DIR, when set, names that folder instead.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : scriptDir;
const sourcePath = join(sourceDir, "BOUNTY.json");

// Where the copy goes: the grader's output folder. MAKEFUN_OUTPUT_DIR
// overrides the default /output when the harness sets it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const targetPath = join(outputDir, "BOUNTY.json");

// Read and sanity-check the list before copying: a malformed BOUNTY.json
// would only be refused later by the house, so fail loudly here instead.
function loadBountyList(path: string): string[] {
  let raw: string;
  try {
    raw = readFileSync(path, "utf8");
  } catch (err) {
    throw new Error(`cannot read BOUNTY.json at ${path}: ${(err as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`BOUNTY.json at ${path} is not valid JSON: ${(err as Error).message}`);
  }
  const bounties = (parsed as { bounties?: unknown }).bounties;
  if (!Array.isArray(bounties) || bounties.length === 0) {
    throw new Error(`BOUNTY.json at ${path} must name at least one bounty in "bounties"`);
  }
  for (const item of bounties) {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error(`BOUNTY.json at ${path} has a bounty entry that is not a non-empty string`);
    }
  }
  return bounties as string[];
}

function main(): void {
  loadBountyList(sourcePath);
  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (err) {
    throw new Error(`cannot create output folder ${outputDir}: ${(err as Error).message}`);
  }
  try {
    copyFileSync(sourcePath, targetPath);
  } catch (err) {
    throw new Error(
      `cannot copy BOUNTY.json from ${sourcePath} to ${targetPath}: ${(err as Error).message}`,
    );
  }
}

try {
  main();
} catch (err) {
  console.error(`entrants1214-monday-entry: ${(err as Error).message}`);
  process.exit(1);
}
