module.exports = {
  // Desired creep count per role, per spawn room.
  populationTargets: {
    harvester: 2,
    upgrader: 2,
    builder: 1,
  },

  // Body parts used when spawning each role (cost must fit available energy).
  bodies: {
    harvester: [WORK, WORK, CARRY, MOVE],
    upgrader: [WORK, CARRY, MOVE],
    builder: [WORK, CARRY, MOVE],
  },
};
