const config = require('config');

function countCreepsByRole(role) {
  return Object.values(Game.creeps).filter((creep) => creep.memory.role === role).length;
}

// Picks the first role that's below its population target, or null if
// everyone's staffed.
function nextRoleToSpawn() {
  for (const role in config.populationTargets) {
    if (countCreepsByRole(role) < config.populationTargets[role]) {
      return role;
    }
  }
  return null;
}

function run() {
  for (const spawnName in Game.spawns) {
    const spawn = Game.spawns[spawnName];
    if (spawn.spawning) continue;

    const role = nextRoleToSpawn();
    if (!role) continue;

    const body = config.bodies[role];
    const name = `${role}_${Game.time}`;
    spawn.spawnCreep(body, name, { memory: { role } });
  }
}

module.exports = { run };
