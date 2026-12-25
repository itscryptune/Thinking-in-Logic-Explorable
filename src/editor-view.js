import { evaluate } from './board.js'
import { text, path, svg, group } from './diagrams.js'

function pin(x, y, k, v, name) {
  return group(
    x,
    y,
    '<g role="button" tabindex="0" aria-label="' +
      name +
      '" data-k="' +
      k +
      '"><circle class="hit" r="20" fill="transparent"/><circle r="8" stroke="var(--i)" stroke-width="2" fill="' +
      (v == null ? 'white' : v ? 'var(--b)' : '#999') +
      '"/></g>'
  )
}
export function drawBoard(s) {
  let nodes = s.nodes,
    vals = evaluate(nodes, s.i),
    wires = '',
    parts = '',
    lights = [],
    h = Math.max(350, ...nodes.map((n) => n.y + 80))
  nodes.forEach(({ g, x, y, w }, j) => {
    let v = vals[j],
      sel = s.pick === j
    if (g === 'Light') lights.push(j)
    w.forEach((from, l) => {
      let dy = w.length === 1 ? 0 : l ? 22 : -22
      if (from != null) {
        let a = nodes[from],
          u = a.x + 55,
          b = x - 55
        wires += path(
          'M' +
            u +
            ' ' +
            a.y +
            'C' +
            (u + 65) +
            ' ' +
            a.y +
            ' ' +
            (b - 65) +
            ' ' +
            (y + dy) +
            ' ' +
            b +
            ' ' +
            (y + dy),
          vals[from]
        )
      }
      parts += pin(
        x - 55,
        y + dy,
        'in' + j + '-' + l,
        vals[from],
        'Input ' + (l + 1) + ' of ' + g + ' ' + (j + 1)
      )
    })
    if (g !== 'Light')
      parts += pin(x + 55, y, 'out' + j, v, 'Connect from ' + g + ' ' + (j + 1))
    parts += group(
      x,
      y,
      `<g role="button" tabindex="0" aria-label="${g} ${j + 1}" data-k="node${j}"><rect class="hit" x="-44" y="-36" width="88" height="72" rx="4" fill="${s.src === j ? '#ffda48' : sel ? '#e9f5ef' : 'var(--p)'}" stroke="${sel ? 'var(--b)' : '#333'}" stroke-width="2"/>${text(0, -6, g, '', 19)}${g === 'Light' ? '<circle cy="15" r="14" fill="' + (v ? '#ffda48' : 'white') + '" stroke="#333"/>' : ''}${text(0, 21, v ?? '?', v ? 'var(--b)' : '', 18)}</g>`
    )
  })
  return { nodes, lights, drawing: svg(wires + parts, h, 540) }
}
