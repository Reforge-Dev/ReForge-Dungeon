# Crypt of the Reforged

Classic top-down 2D dungeon crawler: four rooms, skeleton chasers, ghost patrollers, a boss, a key and a locked door.

> Part of **ReForge**, our Kiroween 2026 *Skeleton Crew* entry. This game is **pure data**: `game.json` + assets, running on the shared engine. There is no custom game code in this repo.
> Engine, editor and the submission repo: <https://github.com/Reforge-Dev/ReForge-Engine>

**Owner:** Andrew Hellmann (built with the ReForge editor) · **Plan and day-by-day tasks:** [PLAN.md](https://github.com/Reforge-Dev/ReForge-Engine/blob/main/docs/PLAN.md) · **Data format:** [CONTRACT.md](https://github.com/Reforge-Dev/ReForge-Engine/blob/main/docs/CONTRACT.md)

## Run it

```bash
node scripts/update-engine.mjs latest   # downloads the engine release into ./vendor (Node 18+)
npx serve .                             # or any static server; then open the printed URL
```

## Layout

| Path | What |
|---|---|
| `index.html` | Canvas + `createGame` bootstrap and generic browser sound output (no gameplay code) |
| `game.json` | The whole game: entity types, scenes, rules, UI |
| `assets/` | CC0 art and audio; licenses in `assets/CREDITS.md` |
| `theme.css` | CSS-variable overrides only |
| `vendor/` | Pinned engine release (`vendor/VERSION`), refreshed with `update-engine.mjs` |
| `.kiro/` | Specs, steering and hooks used to build this game (**never gitignore**) |

## Rules for this repo

1. No custom engine/game code. Missing capability? Open an `engine-gap` issue on the Engine repo; the engine owner adds it as a generic behavior.
2. Only CC0 / properly licensed assets; record each in `assets/CREDITS.md`.
3. Plain commits, small PRs, one approval. Log Kiro usage in the Engine repo's `KIRO_LOG.md`.
4. Commit `vendor/` (the engine copy the game was tested with) so the repo runs offline.

License: MIT

## Entrance milestone

Room 1 is playable using WASD or the arrow keys. Navigate around the stone partition, collect the golden key, then cross the unlocked gate into the green exit.

The current vendored engine is the unchanged v0.1.0 build from the neighboring shared-engine workspace. The release download was unavailable during development; replace it with the official pinned release when available.

Validation: the engine's headless simulation confirms movement, solid-wall collision, the locked gate blocking entry, key collection exactly once, gate removal, and the victory state.

## Skeleton Hall milestone

The entrance exit now leads into room 2 instead of ending the game. Skeleton Hall contains two chasing skeletons, stone obstacles, a 5-point health bar, contact damage with a 0.85-second cooldown, and a temporary victory screen at the hall exit. Health is tracked as a game variable so it can persist across future rooms.

Headless tests verify the entrance-to-hall transition, a successful route past both skeletons, and game over when health reaches zero. The hall exit will lead to room 3 in the next milestone.

## Full dungeon playthrough

All four rooms are connected:
1. **Entrance:** find the key and unlock the gate.
2. **Skeleton Hall:** avoid chasing skeletons and reach the exit.
3. **Ghost Chamber:** avoid patrolling ghosts, collect the sword, and optionally collect a healing potion.
4. **Warden Sanctum:** hold Space within range of the Warden to strike. Defeat it to unlock the golden exit and finish the game.

Controls: WASD or arrow keys to move; hold Space to attack the Warden once you have the sword. Potions restore up to two health points (maximum five). Reload to restart.

Automated simulation verifies a full four-room victory, enemy damage and defeat, potion healing, the sword requirement, and the final gate lock. The complete browser playthrough remains to be verified.

## Difficulty update

The sword is now collected in Skeleton Hall. Both two-hit skeletons must be defeated to unlock the hall gate. In Ghost Chamber, collect two seals guarded by faster patrols to unlock the next gate. The Warden now has five health points and moves faster; attacks have a 0.55-second cooldown. The revised four-room progression was successfully simulated with two health points remaining.

## Key progression and visual polish

Every room now has its own key. Skeletons reveal the silver key, ghost seals reveal the spectral key, and defeating the Warden reveals the royal key at the altar. Collect each key to open its gate. The dungeon uses four room-specific stone palettes, tiled floors, brick walls, glowing portals, torches and upgraded gate art.

## Lava hazards
Rooms 1 and 3 contain lava moats with safe stone bridges. The golden key is across the first moat; the ghost seals are across the second. Lava drains one health point every 0.75 seconds while the player is near it. All hazards use existing engine behavior rules. Headless tests verify safe crossings, sustained lava damage, and a complete four-key victory.

## Pause and connected surfaces
Press Escape or click Pause to open the menu; press Escape again or Resume game to continue. This data-only pause freezes actors and gates gameplay rules; engine timers still advance, so short cooldowns can expire while paused. The lava and bridge visuals are rendered as continuous region sprites independently of the unchanged hazard grid.

Deep lava (interior tiles surrounded by lava on all four sides) immediately ends the run. The outermost lava tiles still cause timed damage, allowing a small mistake without permitting a direct shortcut across the wide pool.

## Title and levels
The title opens a selector with three four-chamber levels: The Forgotten Crypt, The Ashen Labyrinth, and The Hollow Sanctum. Harder levels feature alternate entrance paths, changed enemy positions and patrols, extra obstacles, and stronger enemies. Pause offers Resume, Restart level (resets every gameplay variable and room), and Return to level select. The engine's terminal win/lose state still requires reloading to return to the title. All three levels have been completed in headless simulation.

## Audio
Original synthesized WAV sound effects and a quiet looping ambient soundtrack are included. All gameplay sound triggers use the shared engine's registered playSound action in game.json. The browser host subscribes to the public sound event because the current engine intentionally emits events rather than playing audio itself. Sound begins after the first user interaction to respect browser autoplay restrictions.
