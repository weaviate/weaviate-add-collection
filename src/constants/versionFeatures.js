/**
 * Central registry: featureId -> minimum Weaviate version string.
 *
 * When a weaviateVersion prop is set on <Collection>, any VersionGated
 * component or useVersionFilteredOptions call referencing one of these IDs
 * will be disabled/filtered if the running version is below the minimum.
 *
 * For a feature backported to older minors, use an ascending array holding the
 * first release on each minor line; every later minor is assumed to have it.
 *
 * Add new entries here whenever a Weaviate release introduces a new field,
 * section, or dropdown option.
 */
export const VERSION_FEATURES = {
  // Multi-tenancy
  multiTenancy:                '1.20.0',
  autoTenantCreation:          '1.25.2',
  autoTenantActivation:        '1.25.2',

  // Replication
  replicationAsyncEnabled:     '1.29.0',
  replicationDeletionStrategy: '1.28.0',
  replicationAsyncConfig:      '1.36.0',

  // Vector index types & compression
  dynamicIndexType:            '1.25.0',
  hfreshIndexType:             '1.36.0',  // HFresh cluster-based index (preview)
  rqQuantizationHnsw:          '1.35.0',  // RQ for HNSW index
  rqQuantizationFlat:          '1.35.0',  // RQ for Flat index

  // Multi-vector (HNSW only)
  multiVectorHnsw:             '1.29.0',  // ColBERT-style multi-vector (preview in 1.29)
  muveraEncoding:              '1.31.0',  // MUVERA encoding for multi-vector
  multiVectorHfresh:           '1.40.0',  // MUVERA-only multi-vector on HFresh, for self-provided vectors
  multiVectorHfreshModules:    '1.40.6',  // ... and for multi-vector modules

  // Property indexing
  indexRangeFilters:           '1.24.0',

  // Inverted index
  usingBlockMaxWand:           '1.30.0',

  // Object TTL
  objectTtl:                   '1.35.0',

  // Tokenization methods
  tokenizationGse:             '1.24.0',
  tokenizationTrigram:         '1.24.0',
  tokenizationKagomeKr:        '1.25.7',
  tokenizationKagomeJa:        '1.28.0',
  tokenizationGseCh:           '1.34.0',

  // v1.37 tokenization config
  textAnalyzer:                '1.37.0',
  stopwordPresets:             '1.37.0',

  // Modules
  generativeContextualai:      '1.34.0',
  rerankerContextualai:        '1.34.0',
  vectorizerBind:              '1.21.0',
  vectorizerGpt4all:           '1.21.0',
  vectorizerMulti2vecJinaai:   ['1.25.26', '1.26.11', '1.27.5'],
  vectorizerMulti2vecVoyageai: ['1.25.28', '1.26.12', '1.27.8'],
  vectorizerDatabricks:        '1.26.3',
  vectorizerNvidia:            '1.28.5',  // text2vec-nvidia and multi2vec-nvidia
  vectorizerText2multivecJinaai: ['1.29.9', '1.30.11', '1.31.5'],
  vectorizerModel2vec:         '1.31.0',
  vectorizerMulti2multivecJinaai: '1.32.0',
  vectorizerMorph:             '1.32.6',
  vectorizerMulti2vecAws:      '1.32.6',
  vectorizerMulti2multivecWeaviate: '1.35.0',
  vectorizerDigitalocean:      ['1.35.21', '1.36.15', '1.37.5'],
  vectorizerTwelvelabs:        ['1.37.15', '1.38.9'],
  generativeDigitalocean:      ['1.37.15', '1.38.13', '1.39.2'],
}
