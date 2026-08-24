const memoryManager = require('memoryManager');
const spawnManager = require('spawnManager');
const roleHarvester = require('role.harvester');
const roleUpgrader = require('role.upgrader');
const roleBuilder = require('role.builder');

const roles = {
  harvester: roleHarvester,
  upgrader: roleUpgrader,
  builder: roleBuilder,
};

module.exports.loop = function () {
  memoryManager.cleanup();
  spawnManager.run();

  for (const name in Game.creeps) {
    const creep = Game.creeps[name];
    const role = roles[creep.memory.role];
    if (role) role.run(creep);
  }
};
