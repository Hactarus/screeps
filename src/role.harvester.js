const utils = require('utils');

/**
 * Harvests energy and delivers it to spawns/extensions.
 * Falls back to the controller if nothing needs filling.
 */
function run(creep) {
  if (creep.store.getFreeCapacity() > 0) {
    utils.harvestEnergy(creep);
    return;
  }

  const delivered = utils.transferEnergyToClosestTarget(creep, [
    STRUCTURE_SPAWN,
    STRUCTURE_EXTENSION,
  ]);

  if (!delivered) {
    if (creep.upgradeController(creep.room.controller) === ERR_NOT_IN_RANGE) {
      creep.moveTo(creep.room.controller, { visualizePathStyle: { stroke: '#ffffff' } });
    }
  }
}

module.exports = { run };
