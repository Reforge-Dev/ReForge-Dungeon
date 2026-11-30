import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateGame, createSimulation } from "../vendor/reforge-engine.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const hook = process.argv.includes("--hook");
const messages = [];
function report(message, error = false) {
  messages.push(message);
  (error ? console.error : console.log)(message);
}
try {
  const file = process.argv[2] && !hook ? path.resolve(process.argv[2]) : path.join(root, "game.json");
  const game = JSON.parse(fs.readFileSync(file, "utf8"));
  const result = validateGame(game);
  if (!result.ok) {
    for (const error of result.errors) report(error.path + ": " + error.message, true);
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
        report("Missing asset: " + asset, true);
        process.exitCode = 1;
      }
    }
    if (!process.exitCode) report("PASS: game.json and " + assets.size + " asset references");
  }
} catch (error) {
  report(error.message, true);
  process.exitCode = 1;
}

if (hook) fs.appendFileSync(path.join(root, "kiro-validation.log"), new Date().toISOString() + " | " + (process.exitCode ? "FAIL" : "PASS") + " | " + messages.join("; ") + "\n");
