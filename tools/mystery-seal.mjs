// Seals each Murder Mystery case's solution block (base64) so reading a case file doesn't spoil it.
// Run from the repo root: node tools/mystery-seal.mjs   (cases already sealed are left alone)
// To unseal one for editing: node tools/mystery-seal.mjs --open 01-last-toast.js
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { sealSolution, openSolution } from "../supabase/functions/_shared/mystery-engine.js";

const dir = join(import.meta.dirname, "../supabase/functions/_shared/mystery-cases");
const openOne = process.argv[2] === "--open" ? process.argv[3] : null;
const files = readdirSync(dir).filter(f => /^\d+-.*\.js$/.test(f) && (!openOne || f === openOne));

for (const f of files) {
  const path = join(dir, f), src = readFileSync(path, "utf8");
  const c = (await import(pathToFileURL(path).href + "?t=" + Date.now())).default;
  const start = src.search(/\n  solution: /);
  if (start < 0) { console.log(`${f}: no solution block found`); continue; }
  const sealed = typeof c.solution === "string";
  if (!openOne && sealed) { console.log(`${f}: already sealed`); continue; }
  const end = src.lastIndexOf("\n};");
  const value = openOne ? JSON.stringify(openSolution(c), null, 2).replace(/\n/g, "\n  ") : JSON.stringify(sealSolution(c.solution));
  writeFileSync(path, src.slice(0, start) + "\n  solution: " + value + src.slice(end));
  console.log(`${f}: ${openOne ? "opened" : "sealed"}`);
}
