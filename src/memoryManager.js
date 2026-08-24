// Removes memory left behind by creeps that have died, so Memory.creeps
// doesn't grow forever.
function cleanup() {
  for (const name in Memory.creeps) {
    if (!(name in Game.creeps)) {
      delete Memory.creeps[name];
    }
  }
}

module.exports = { cleanup };
