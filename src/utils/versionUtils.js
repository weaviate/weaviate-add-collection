/**
 * Lightweight semver utilities — no external library.
 * Supports "MAJOR.MINOR.PATCH" strings only.
 */

/**
 * Parse a version string like "1.25.3" into an integer triple.
 * Returns [0, 0, 0] for empty / null / malformed input.
 *
 * @param {string|null|undefined} versionStr
 * @returns {[number, number, number]}
 */
export function parseVersion(versionStr) {
  if (!versionStr || typeof versionStr !== 'string') return [0, 0, 0]
  const [major, minor, patch] = versionStr.trim().split('.').map(p => parseInt(p, 10) || 0)
  return [major || 0, minor || 0, patch || 0]
}

/**
 * Returns true when `actual` >= `required`.
 * Both arguments are [major, minor, patch] triples from parseVersion().
 *
 * @param {[number, number, number]} actual
 * @param {[number, number, number]} required
 * @returns {boolean}
 */
export function isVersionAtLeast(actual, required) {
  for (let i = 0; i < 3; i++) {
    if (actual[i] > required[i]) return true
    if (actual[i] < required[i]) return false
  }
  return true // equal
}

/**
 * Resolve which minimum version applies to `actual` for a VERSION_FEATURES
 * entry, or null when the feature is available.
 *
 * An entry is one version, or an ascending array when the feature was
 * backported: each element is the first release carrying it on that minor line,
 * and every minor after the last element has it.
 *
 * @param {[number, number, number]} actual
 * @param {string|string[]} spec
 * @returns {string|null}
 */
export function missingVersion(actual, spec) {
  const required = [].concat(spec).find(v => {
    const [major, minor] = parseVersion(v)
    return major > actual[0] || (major === actual[0] && minor >= actual[1])
  })
  return !required || isVersionAtLeast(actual, parseVersion(required)) ? null : required
}
