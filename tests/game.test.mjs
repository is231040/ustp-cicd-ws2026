import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBoard, createPiece, rotate, hasCollision } from '../src/game.ts';

test('board has 20 rows and 10 empty columns', () => {
  const board = createBoard();
  assert.equal(board.length, 20);
  assert.ok(board.every(row => row.length === 10 && row.every(cell => cell === null)));
});

test('board rows are independent', () => {
  const board = createBoard();
  board[0][0] = 'T';
  assert.equal(board[1][0], null);
});

test('I piece spawns centered at the top', () => {
  assert.deepEqual(createPiece('I'), { type: 'I', matrix: [[1, 1, 1, 1]], x: 3, y: 0 });
});

test('pieces contain independent copies of shape matrices', () => {
  const piece = createPiece('T');
  piece.matrix[0][1] = 0;
  assert.equal(createPiece('T').matrix[0][1], 1);
});

test('rotation is clockwise and does not mutate input', () => {
  const matrix = [[1, 0, 0], [1, 1, 1]];
  assert.deepEqual(rotate(matrix), [[1, 1], [1, 0], [1, 0]]);
  assert.deepEqual(matrix, [[1, 0, 0], [1, 1, 1]]);
});

test('four rotations restore a piece', () => {
  const original = createPiece('L').matrix;
  let matrix = original;
  for (let i = 0; i < 4; i++) matrix = rotate(matrix);
  assert.deepEqual(matrix, original);
});

test('an empty board allows a valid move', () => {
  assert.equal(hasCollision(createBoard(), createPiece('O'), 1, 1), false);
});

test('pieces collide with both side walls and the floor', () => {
  const board = createBoard();
  const piece = createPiece('O');
  assert.equal(hasCollision(board, { ...piece, x: 0 }, -1), true);
  assert.equal(hasCollision(board, { ...piece, x: 8 }, 1), true);
  assert.equal(hasCollision(board, { ...piece, y: 18 }, 0, 1), true);
});

test('pieces collide with occupied board cells', () => {
  const board = createBoard();
  const piece = createPiece('O');
  board[2][piece.x] = 'T';
  assert.equal(hasCollision(board, piece, 0, 1), true);
});
