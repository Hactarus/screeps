# Screeps AI

Basic modular AI, one file per responsibility:

- `main.js` — game loop entry point; dispatches creeps to their role handler.
- `config.js` — tunable population targets and creep bodies.
- `spawnManager.js` — spawns creeps to fill population targets.
- `memoryManager.js` — clears memory for dead creeps.
- `role.harvester.js` / `role.upgrader.js` / `role.builder.js` — per-role behavior.
- `utils.js` — helpers shared across roles (harvesting, delivering energy).

Screeps loads modules by filename with no subfolders, so these files are
kept flat under `src/` and uploaded as-is (e.g. via the Screeps CLI or the
in-game editor).
