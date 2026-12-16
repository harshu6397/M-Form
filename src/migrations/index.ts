import * as migration_20261215_172117_initial from './20261215_172117_initial';
import * as migration_20261216_040057_user_roles from './20261216_040057_user_roles';

export const migrations = [
  {
    up: migration_20261215_172117_initial.up,
    down: migration_20261215_172117_initial.down,
    name: '20261215_172117_initial',
  },
  {
    up: migration_20261216_040057_user_roles.up,
    down: migration_20261216_040057_user_roles.down,
    name: '20261216_040057_user_roles'
  },
];
