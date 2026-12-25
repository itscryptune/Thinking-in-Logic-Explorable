import test from 'node:test'
import assert from 'node:assert/strict'
import { validBoard, parseBoard, moveNode, bounds, evaluate } from '../src/board.js'
const node = (g, w) => ({ g, w, x: 90, y: 80 })
test('accept a complete board and an unfinished board', () => {
  assert.equal(validBoard([node('A', []), node('NOT', [0]), node('Light', [1])]), true)
  assert.equal(validBoard([node('AND', [null, null])]), true)
})
test('reject a missing AND pin', () => {
  assert.equal(validBoard([node('AND', [null])]), false)
})
test('reject loops, missing sources and duplicate switches', () => {
  assert.equal(validBoard([node('NOT', [1]), node('NOT', [0])]), false)
  assert.equal(validBoard([node('Light', [4])]), false)
  assert.equal(validBoard([node('A', []), node('A', [])]), false)
})

test('reject positions outside the editor and malformed boards', () => {
  assert.equal(validBoard([{ ...node('A', []), x: 0 }]), false)
  assert.equal(validBoard([{ ...node('A', []), y: 3001 }]), false)
  assert.equal(validBoard({ nodes: [] }), false)
  assert.equal(validBoard([node('Light', [0])]), false)
})

test('parse stored data safely', () => {
  assert.equal(parseBoard('{broken'), null)
  assert.equal(parseBoard(JSON.stringify([node('AND', [null])])), null)
  const board = [node('A', []), node('Light', [0])]
  assert.deepEqual(parseBoard(JSON.stringify(board)), board)
  assert.deepEqual(parseBoard('[]'), [])
})
test('movement and validation agree', () => {
  const part = node('A', [])
  moveNode(part, -100, 9000)
  assert.deepEqual([part.x, part.y], [bounds.minX, bounds.maxY])
  assert.equal(validBoard([part]), true)
  moveNode(part, 9000, -100)
  assert.deepEqual([part.x, part.y], [bounds.maxX, bounds.minY])
  assert.equal(validBoard([part]), true)
})

test('evaluate a wired XOR and missing input', () => {
  const board = [node('A', []), node('B', []), node('XOR', [0, 1]), node('Light', [2])]
  assert.deepEqual([0, 4, 8, 12].map(i => evaluate(board, i)[3]), [0, 1, 1, 0])
  board[2].w[1] = null
  assert.equal(evaluate(board, 8)[3], null)
})
