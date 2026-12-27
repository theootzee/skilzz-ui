/**
 * Format a quiz score/points value for display.
 * Trims trailing zeros for clean display: 4.00 -> "4", 1.50 -> "1.5".
 */
export function formatPoints(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return value ?? '0'
  return Number(n.toFixed(2)).toString()
}
