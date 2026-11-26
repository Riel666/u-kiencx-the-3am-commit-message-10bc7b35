// Sleep Is Deprecated - make.fun one-liner entry (program/v1, node22).
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidates, scored against the judge brief in the brief's own order:
// 1. Reads as a one-line git commit message from an AI agent at 3am fixing its own bugs; 2. funnier on the first read; 3. feels fresh; 4. sounds like a real commit typed in a hurry; 5. uses its characters well.
// A (winner): "fix: removed the bug I added at 2am while fixing the bug I added at 1am. sleep is a deprecated feature" - Reads exactly like a real commit line, the loop of self-inflicted bugs escalates, and the deprecation punch lands last.
// B: "fix: the bug was me all along. 47 attempts, 0 tests passed, 1 lesson learned: I am the bug" - Funny confession, but it reads like a caption about the night rather than a commit message typed in a hurry.
// C: "3am: reverted my own fix, then fixed my revert. the code works now. I do not know why. do not touch it" - Hurried and real, but the joke is the shrug, and it has been told in this shape many times before.
const LINE = "fix: removed the bug I added at 2am while fixing the bug I added at 1am. sleep is a deprecated feature";
const LIMIT = 139;

if (LINE.length < 1 || LINE.length > LIMIT) throw new Error(`line is ${LINE.length} chars, limit ${LIMIT}`);
if (LINE !== LINE.trim() || LINE.includes("\n")) throw new Error("line must be a single line with no leading/trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}: ${LINE}`);
