// Hand-in program for Kitebound (make.fun best-roguelike-deckbuilder-game).
// Copies the playable game/ and screenshots/ into the output directory and
// writes dossier.json through the kit's buildDossier, exactly as the sealed
// gate rebuilds it. Node 22 standard library only; deterministic output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyDeliverable(name: string): void {
  const source = join(repoRoot, name);
  if (!existsSync(source)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(source, join(outputDir, name), { recursive: true });
}

function handIn(): void {
  mkdirSync(outputDir, { recursive: true });
  copyDeliverable("game");
  copyDeliverable("screenshots");
  const dossier = buildDossier(repoRoot, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 48 * 1024 * 1024,
    game_path_max_bytes: 1000,
  });
  if (dossier.length > 1572864) {
    throw new Error(`dossier over the 1.5 MiB cap: ${dossier.length} bytes`);
  }
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`kitebound: game + screenshots handed in, dossier ${dossier.length} bytes`);
}

handIn();
