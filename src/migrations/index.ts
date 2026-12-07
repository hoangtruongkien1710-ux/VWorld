import * as migration_20261207_180323_initial from './20261207_180323_initial';

export const migrations = [
  {
    up: migration_20261207_180323_initial.up,
    down: migration_20261207_180323_initial.down,
    name: '20261207_180323_initial'
  },
];
