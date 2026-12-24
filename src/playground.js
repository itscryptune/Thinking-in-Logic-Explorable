import { op } from './logic.js'
import { btn, section, mount, note } from './ui.js'
import { input } from './board.js'

let lab = section(
  10,
  'Make your own circuit',
  'Click A or B and read the XOR output.'
)
const demo = () => [
  { g: 'A', x: 70, y: 80, w: [] },
  { g: 'B', x: 70, y: 222, w: [] },
  { g: 'XOR', x: 270, y: 150, w: [0, 1] },
  { g: 'Light', x: 462, y: 150, w: [2] }
]
function evaluate(nodes, i) {
  let memo = {},
    stack = new Set()
  function get(j) {
    if (j == null || stack.has(j)) return null
    if (j in memo) return memo[j]
    let { g, w } = nodes[j]
    stack.add(j)
    let v = w.map(get)
    stack.delete(j)
    return (memo[j] = input(g)
      ? (i >> (3 - 'ABCD'.indexOf(g))) & 1
      : v.includes(null)
        ? null
        : g === 'Light'
          ? v[0]
          : op(g, ...v))
  }
  return nodes.map((_, j) => get(j))
}
const board = demo()
mount(lab, { i: 0 }, (s) => {
  const values = evaluate(board, s.i)
  return btn('A', 'A ' + values[0]) + btn('B', 'B ' + values[1]) +
    note('Light ' + values[3])
}, (s, key) => {
  s.i ^= key === 'A' ? 8 : 4
}, { persist: false })
