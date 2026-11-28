// Checks Murder Mystery case files: node tools/mystery-check.mjs [file ...]   (no args = every case file)
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkCase, openSolution, minPlayers, maxPlayers, LEVELS } from "../supabase/functions/_shared/mystery-engine.js";

const dir = join(import.meta.dirname, "../supabase/functions/_shared/mystery-cases");
const files = process.argv.length > 2 ? process.argv.slice(2) : readdirSync(dir).filter(f => /^\d+-.*\.js$/.test(f));
let bad = 0;
for (const f of files) {
  let c;
  try { c = (await import(pathToFileURL(join(dir, f.replace(/^.*[\/]/, ""))).href)).default; }
  catch (e) { console.log(`✗ ${f}: can't load: ${e.message}`); bad++; continue; }
  const errs = checkCase(c);
  if (errs.length) { bad++; console.log(`✗ ${f}`); errs.forEach(e => console.log("   " + e)); }
  else console.log(`✓ ${f}: "${c.title}", ${LEVELS[c.level]}, ${minPlayers(c)}-${maxPlayers(c)} players, ${c.coroner.length} rounds, ${c.clues.length} clues${typeof c.solution === "string" ? ", sealed" : ""}`);
  void openSolution;
}
process.exit(bad ? 1 : 0);
