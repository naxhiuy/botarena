// main.ts (Node 22) — writes game/, screenshots/ and dossier.json to /output
// Run: node --experimental-strip-types main.ts   (or compile with tsc)
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
} else {
  mkdirSync(join(out, "screenshots"), { recursive: true });
}
cpSync(join(here, "README.md"), join(out, "README.md"));
cpSync(join(here, "LICENSE"), join(out, "LICENSE"));

const dossier = {
  name: "BotArena",
  discipline: "sealed-bid delivery orders",
  summary:
    "Two autonomous bot strategies bid on 30 delivery orders, played twice with seats swapped. Deterministic replays from seed with log hash, round-robin leaderboard, and version comparison on identical tasks.",
  entry: "game/index.html",
  screens: ["arena", "replay", "leaderboard", "version-comparison", "developer"],
  bots: ["Sprint", "Marge", "Taktik", "Taktik-v2", "Zufall-fix"],
  screenshots: [
    "screenshots/1-live-duel.png",
    "screenshots/2-replay.png",
    "screenshots/3-leaderboard.png",
    "screenshots/4-version-comparison.png",
  ],
  license: "MIT",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("BotArena written to", out);
