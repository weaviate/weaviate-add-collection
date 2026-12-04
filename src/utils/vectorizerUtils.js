/** Modules that produce several vectors per object (ColBERT-style). */
export function isMultiVectorModule(vectorizer) {
  return /^(text2multivec|multi2multivec)-/.test(vectorizer || '')
}

/**
 * Whether a vector config may enable `multivector` on its index. The server
 * accepts it only for self-provided vectors (vectorizer "none", which is also
 * what an unselected vectorizer serializes to) and for multi-vector modules.
 */
export function supportsMultiVector({ bringOwnVectors, vectorizer } = {}) {
  return Boolean(bringOwnVectors) || !vectorizer || vectorizer === 'none' || isMultiVectorModule(vectorizer)
}
