#!/usr/bin/env node
/**
 * Checks a commit message file against the lmipsum commit rules
 * (commitlint.config.mjs beside this file); the commit-rules pre-commit hook.
 *
 * Usage: lmipsum-commit-rules <commit message file>
 * Exits 1 with commitlint's report when a rule is broken.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import format from "@commitlint/format";
import lint from "@commitlint/lint";
import load from "@commitlint/load";

const file = process.argv[2];
if (!file) {
  console.error("usage: lmipsum-commit-rules <commit message file>");
  process.exit(2);
}
// Resolved from here, not from the checked repository: the shared config and
// its presets are this package's dependencies.
const here = fileURLToPath(new URL(".", import.meta.url));
const config = await load({}, { cwd: here, file: "commitlint.config.mjs" });
// A comment line of an editor-written message is not part of the commit.
const message = readFileSync(file, "utf8").replace(/^#.*\n?/gm, "");
const report = await lint(message, config.rules, {
  parserOpts: config.parserPreset?.parserOpts,
  ignores: config.ignores,
  defaultIgnores: config.defaultIgnores,
});
if (!report.valid) {
  console.error(format({ results: [report] }, { color: false, helpUrl: "https://www.conventionalcommits.org/" }));
  process.exit(1);
}
