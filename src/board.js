import { gates } from './logic.js'
export const input = (name) => ['A', 'B', 'C', 'D'].includes(name)
export function pins(name) {
  if (input(name)) return 0
  if (name === 'NOT' || name === 'Light') return 1
  return 2
}
export const bounds = { minX: 67, maxX: 473, minY: 62, maxY: 3000 }
export function moveNode(node, x, y) {
  node.x = Math.min(bounds.maxX, Math.max(bounds.minX, x))
  node.y = Math.min(bounds.maxY, Math.max(bounds.minY, y))
}
export function validBoard(nodes) {
  if (!Array.isArray(nodes) || nodes.length > 24) return false
  const switches = new Set()
  for (const node of nodes) {
    if (!node || !['Light', ...'ABCD', ...gates].includes(node.g)) return false
    if (input(node.g)) {
      if (switches.has(node.g)) return false
      switches.add(node.g)
    }
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return false
    if (node.x < bounds.minX || node.x > bounds.maxX ||
        node.y < bounds.minY || node.y > bounds.maxY) return false
    if (!Array.isArray(node.w) || node.w.length !== pins(node.g)) return false
    for (const source of node.w) {
      if (source === null) continue
      if (!Number.isInteger(source) || !nodes[source] || nodes[source].g === 'Light')
        return false
    }
  }
  const seen = new Set(),
    active = new Set()
  function visit(index) {
    if (index === null || seen.has(index)) return true
    if (active.has(index)) return false
    active.add(index)
    if (!nodes[index].w.every(visit)) return false
    active.delete(index)
    seen.add(index)
    return true
  }
  return nodes.every((_, index) => visit(index))
}

export function parseBoard(text) {
  try {
    const nodes = JSON.parse(text)
    return validBoard(nodes) ? nodes : null
  } catch {
    return null
  }
}
