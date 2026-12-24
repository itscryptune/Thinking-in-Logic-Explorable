import { loop } from './diagrams.js'
const book = document.querySelector('#book')
let value = 0
function draw() {
  book.innerHTML = loop(value)
}
book.onclick = (event) => {
  if (!event.target.closest('[data-k="A"]')) return
  value ^= 1
  draw()
}
draw()
