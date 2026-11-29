import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateGame, createSimulation } from "../vendor/reforge-engine.js";

const root = fileURLToPath(new URL("../", import.meta.url));
try {
  const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, "game.json");
  const game = JSON.parse(fs.readFileSync(file, "utf8"));
  const result = validateGame(game);
  if (!result.ok) {
    for (const error of result.errors) console.error(error.path + ": " + error.message);
    process.exitCode = 1;
  } else {
    const assets = new Set(createSimulation(game).assetPaths());
    for (const rule of game.rules ?? []) {
      for (const action of rule.then ?? []) {
        if (action.do === "playSound") assets.add(action.sound);
      }
    }
    for (const asset of assets) {
      if (!fs.existsSync(path.resolve(root, asset))) {
        console.error("Missing asset: " + asset);
        process.exitCode = 1;
      }
    }
    if (!process.exitCode) console.log("PASS: game.json and " + assets.size + " asset references");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
