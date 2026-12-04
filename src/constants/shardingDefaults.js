/**
 * Defaults for the collection sharding config.
 *
 * Empty strings (not numbers) so <input type="number"> stays controlled and
 * "not set" is distinguishable from 0.
 *
 * desiredVirtualCount is deliberately absent: the server always recomputes it
 * as desiredCount * virtualPerPhysical and ignores whatever is sent.
 */
export const DEFAULT_SHARDING_CONFIG = {
  virtualPerPhysical: '',
  desiredCount: '',
}

export const createDefaultShardingConfig = () => ({ ...DEFAULT_SHARDING_CONFIG })
