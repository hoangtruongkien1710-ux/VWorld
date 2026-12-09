import * as migration_20261207_180323_initial from './20261207_180323_initial';
import * as migration_20261209_170025_tin_tuc from './20261209_170025_tin_tuc';

export const migrations = [
  {
    up: migration_20261207_180323_initial.up,
    down: migration_20261207_180323_initial.down,
    name: '20261207_180323_initial',
  },
  {
    up: migration_20261209_170025_tin_tuc.up,
    down: migration_20261209_170025_tin_tuc.down,
    name: '20261209_170025_tin_tuc'
  },
];
