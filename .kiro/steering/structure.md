---
inclusion: always
---
# Repository structure

- game.json: all scenes, gameplay rules, variables and widgets
- assets/: credited artwork and audio
- vendor/: shared engine artifacts and version provenance
- index.html: static host bootstrap and generic audio output
- theme.css: engine CSS variable overrides
- scripts/validate-game.mjs: development-only validator
- .kiro/: specs, steering and validation hook

Run node scripts/validate-game.mjs before pushing. Do not claim a Kiro hook ran until the IDE actually executes it. Keep the game playable from a static server and GitHub Pages.
