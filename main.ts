import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const caps = {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

await mkdir(outputDir, { recursive: true });
for (const directory of ["game", "screenshots"]) {
  const source = new URL(`./${directory}`, import.meta.url);
  await cp(source, join(outputDir, directory), { recursive: true });
}

const dossier = await buildDossier(outputDir, caps);
await writeFile(join(outputDir, "dossier.json"), dossier);
