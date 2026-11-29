# Dungeon requirements

## R1 — Navigation
When the player starts a level, the game shall load its first chamber and support WASD or arrow-key movement with solid wall collision.

## R2 — Progression
Each of three selectable difficulty levels shall contain four chambers. The player shall collect four distinct keys to open the corresponding gates. Encounter rewards shall spawn once.

## R3 — Encounters
The skeleton hall shall require defeating both chasing skeletons with the sword. The ghost chamber shall require two seals while avoiding patrols. The sanctum shall require defeating the Warden before obtaining its key.

## R4 — Hazards and combat
The game shall display a sword swing and a cooldown. Lava shall damage the player on shallow contact; deep lava shall end the run. Advanced levels shall warn of rock or magic strikes before impact. The Warden shall traverse lava without damage.

## R5 — Interface
The game shall offer title, level selection, controls, credits, health and objective HUDs, and pause/resume, restart and level selection. Defeat shall offer restart and selection without resume.

## R6 — Presentation and portability
The dungeon shall render original licensed artwork and use engine sound events. It shall run from a static host using pinned shared-engine artifacts, with no game-specific runtime logic outside game.json.

## R7 — Validation
When game.json is saved, the game shall be validated against the vendored engine and local asset references checked. Report any errors with actionable paths.

## Known limitations
Pause freezes actors and gameplay rules, not the engine clock. Victory currently requires a reload. The vendored engine is a locally built 0.1.0 artifact, not byte-verified against the official release. Generic browser audio output is in the host bootstrap.
