export function op(gate, a, b) {
  switch (gate) {
    case 'AND':
      return a & b
    default:
      throw new Error('Unknown gate: ' + gate)
  }
}
export const bits = (number, width = 2) =>
  number.toString(2).padStart(width, '0').split('').map(Number)
export const range = (count) => Array.from({ length: count }, (_, index) => index)
