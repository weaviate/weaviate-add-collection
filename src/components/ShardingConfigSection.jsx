import React from 'react';
import { DEFAULT_SHARDING_CONFIG } from '../constants/shardingDefaults';

const ShardingConfigSection = ({ config = DEFAULT_SHARDING_CONFIG, setConfig, multiTenancyEnabled = false }) => {
  const update = (field, value) => {
    setConfig({ ...config, [field]: value });
  };

  return (
    <div>
      {multiTenancyEnabled && (
        <small className="hint" style={{ display: 'block', marginBottom: '12px', color: '#b45309' }}>
          Multi-tenancy is enabled, so these settings are left out of the schema: Weaviate creates
          one shard per tenant and rejects a sharding config.
        </small>
      )}

      <div className="field">
        <label>Desired Count:</label>
        <input
          type="number"
          step="1"
          min="1"
          value={config.desiredCount}
          onChange={e => update('desiredCount', e.target.value)}
          placeholder="server default"
        />
        <small className="hint">Number of physical shards for this collection (default: one per node).</small>
      </div>

      <div className="field">
        <label>Virtual Per Physical:</label>
        <input
          type="number"
          step="1"
          min="1"
          value={config.virtualPerPhysical}
          onChange={e => update('virtualPerPhysical', e.target.value)}
          placeholder="128"
        />
        <small className="hint">
          Virtual shards per physical shard. Higher values smooth out rebalancing (default: 128).
        </small>
      </div>
    </div>
  );
};

export default ShardingConfigSection;
