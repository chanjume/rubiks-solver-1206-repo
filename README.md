# Rubik's Cube solver — rubiks-cube-solver-01-run-20261206

Two-phase solver (Herbert Kociemba's algorithm as cubejs 1.3.2 implements it),
driven in two deterministic stages per cube:

1. First solution of at most 22 moves (the house baseline's answer) as a guaranteed
   fallback, so an unseen cube can never come back empty.
2. Keep searching to at most 21 moves until a fixed node budget (30,000,000 search
   nodes per cube) is spent, keeping the shortest solution found.

The budget is counted in search nodes, never the wall clock, so two executions
write the same bytes. One run over the practice set takes about 16 s locally
(limit 60 s).

## Files

- `main.ts` — the entrypoint (`node /bot/main.ts`): reads `/input/<id>/cube.txt`,
  writes `/output/<id>/solution.txt`.
- `cube.mjs` — the cubie model (from cubejs 1.3.2, MIT).
- `twophase.mjs` — coordinates, move/pruning tables and the two-phase search
  (from cubejs 1.3.2 via make.fun's two-phase 1.0.0 baseline, MIT).
- `NOTICE` — upstream licences and copyright lines.

## Practice result (official kit scorer)

Score **667,388** of 1,000,000; passed 1; answered 10/10; lengths 18–21 moves
(mean 19.8). The house baseline (first ≤22-move solution only) scores about
585,000 on the same set, so this entry beats it by about 82,000 points.

Per instance (points × 1,000): i001 712, i002 592, i003 650, i004 592,
i005 767, i006 592, i007 664, i008 756, i009 699, i010 650.

## What did not help

Searching all 24 whole-cube orientations with the budget split between them
scored 647,940 — worse than one deep search. Diminishing returns set in past
about 30M nodes per cube (100M nodes: 672,250 but 42 s, too close to the
60 s wall on a possibly slower grader).
