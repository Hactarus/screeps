/**
 * Shared helpers used across roles.
 */

// Finds the closest active energy source and harvests it, moving in if needed.
function harvestEnergy(creep) {
  const source = creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE);
  if (!source) return;

  if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
    creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' } });
  }
}

// Delivers carried energy to the closest structure that still needs it
// (spawn/extension first, falls back to the controller via the caller).
function transferEnergyToClosestTarget(creep, structureTypes) {
  const target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
    filter: (structure) =>
      structureTypes.includes(structure.structureType) &&
      structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0,
  });
  if (!target) return false;

  if (creep.transfer(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
    creep.moveTo(target, { visualizePathStyle: { stroke: '#ffffff' } });
  }
  return true;
}

module.exports = {
  harvestEnergy,
  transferEnergyToClosestTarget,
};
