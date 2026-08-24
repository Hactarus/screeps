const utils = require('utils');

/**
 * Gathers energy then upgrades the room controller.
 * Toggles between the two states using memory, like the official examples.
 */
function run(creep) {
  if (creep.memory.working && creep.store[RESOURCE_ENERGY] === 0) {
    creep.memory.working = false;
  }
  if (!creep.memory.working && creep.store.getFreeCapacity() === 0) {
    creep.memory.working = true;
  }

  if (!creep.memory.working) {
    utils.harvestEnergy(creep);
    return;
  }

  if (creep.upgradeController(creep.room.controller) === ERR_NOT_IN_RANGE) {
    creep.moveTo(creep.room.controller, { visualizePathStyle: { stroke: '#ffffff' } });
  }
}

module.exports = { run };
