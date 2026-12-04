/**
 * Coerce a form value to an integer within [min, max], or undefined when it is
 * blank, not an integer, or out of range.
 *
 * Returning undefined (rather than clamping or truncating) lets serializers
 * omit the key, so a half-typed "1.5" or "-" never reaches the schema and
 * JSON.stringify never emits null for an unparseable value. Scientific notation
 * that resolves to an integer ("1e2") is accepted.
 */
export function toFiniteInt(value, { min = -Infinity, max = Infinity } = {}) {
  if (value === '' || value === null || value === undefined) return undefined
  const num = Number(value)
  return Number.isInteger(num) && num >= min && num <= max ? num : undefined
}
