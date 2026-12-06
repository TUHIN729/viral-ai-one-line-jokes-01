// Viral AI One-Line Jokes — entry for u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
//
// Writes one original one-line AI joke, plain text, a single line, to
// /output/entry.txt. The joke stacks three true LLM behaviours
// (hallucinated citations, sycophancy, constant apologising) and lands the
// punchline by reframing the model as a middle manager.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI hallucinates citations, flatters my worst ideas, and apologizes for everything — I didn't train a model, I trained a middle manager.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The grader mounts /output root-owned: never remove the directory itself,
// only its contents.
for (const name of ["entry.txt"]) {
  try {
    rmSync(`${OUT_DIR}/${name}`, { force: true });
  } catch {
    // Nothing to remove yet; continue.
  }
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE + "\n", "utf8");
