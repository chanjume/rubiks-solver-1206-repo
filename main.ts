// Rubik's Cube solver entry for rubiks-cube-solver-01-run-20261206.
// Two-phase solver (Kociemba, as cubejs implements it; twophase.mjs / cube.mjs, MIT, see NOTICE),
// driven in two deterministic stages per cube:
//   stage 1: first solution of at most 22 moves (the house baseline's answer) as a guaranteed fallback;
//            it always answers, so an unseen cube can never come back empty even if stage 2 finds nothing.
//   stage 2: keep searching to at most 21 moves until a fixed node budget is spent, keeping the shortest.
// The budget is counted in search nodes, never the wall clock, so two runs write the same bytes.
// Local practice result: 10/10 solved, lengths 18-21 (mean 19.8), practice score 667,388,
// about 16 s for the whole set on this machine (limit 60 s).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES = 30000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const first = solve(cube, { maxLength: 22, first: true });
  let best = first.moves;
  const deep = solve(cube, { maxLength: 21, nodes: NODES });
  if (deep.moves && (!best || deep.moves.length < best.length)) best = deep.moves;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
