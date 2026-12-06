import { expect } from "bun:test";
import { lines, numberArray } from "../utils/input";
import { check } from "prettier";

const getAdjacents = (input: string) => {
  const values = lines(input);
  const lights = {} as Record<number, number[]>;

  for (const line of values) {
    const [a, b] = line.split("-");
    const from = Number(a);
    const to = b.split(",").map(Number);

    lights[from] ??= [];
    lights[from].push(...to);

    for (const t of to) {
      lights[t] ??= [];
      lights[t].push(from);
    }
  }

  return lights;
};

const getGrid = (lights: Record<number, number[]>) => {
  const allLights = Object.keys(lights).map(Number);
  const amount = allLights.length;
  const squareSide = Math.sqrt(amount);

  const grid = Array(squareSide)
    .fill(0)
    .map(() => Array(squareSide).fill(0));

  //  1  3  5  7
  //  2  4  6  8
  //  9 10 11 12
  // 13 ...

  // first two
  grid[0][0] = allLights.find((l) => lights[l].length === 2);
  grid[1][0] = lights[grid[0][0]][0];

  // first two rows
  for (let j = 1; j < squareSide; j++) {
    grid[0][j] = lights[grid[0][j - 1]].find((n) => !grid.flat().includes(n));
    grid[1][j] = lights[grid[1][j - 1]].find((n) => lights[grid[0][j]].includes(n) && !grid.flat().includes(n));
  }

  // rest
  for (let i = 2; i < squareSide; i++) {
    for (let j = 0; j < squareSide; j++) {
      if (j === 0) {
        grid[i][j] = lights[grid[i - 1][j]].find((n) => !grid.flat().includes(n));
        continue;
      }

      grid[i][j] = lights[grid[i][j - 1]].find((n) => lights[grid[i - 1][j]].includes(n) && !grid.flat().includes(n));
    }
  }

  return grid;
};

export const partOne = (input: string) => {
  const lights = getAdjacents(input);
  const grid = getGrid(lights);

  const center = (Math.sqrt(Object.keys(lights).length) - 1) / 2;

  return grid[center][center];
};

export const partTwo = (input: string) => {
  const lights = getAdjacents(input);
  const grid = getGrid(lights);

  const size = grid.length;

  let r1 = grid.findIndex((r) => r.includes(1)),
    c1 = grid[r1].findIndex((c) => c === 1),
    r2 = grid.findIndex((r) => r.includes(2)),
    c2 = grid[r2].findIndex((c) => c === 2),
    r3 = grid.findIndex((r) => r.includes(3)),
    c3 = grid[r3].findIndex((c) => c === 3),
    r2026 = grid.findIndex((r) => r.includes(2026)),
    c2026 = grid[r2026].findIndex((c) => c === 2026);

  // 1 -> 47 30
  // 2 -> 29 59
  // 3 -> 56 35

  // Rotate:
  for (let _ = 0; _ < 4; _++) {
    [r1, c1] = [c1, size - 1 - r1];
    [r2, c2] = [c2, size - 1 - r2];
    [r3, c3] = [c3, size - 1 - r3];
    [r2026, c2026] = [c2026, size - 1 - r2026];

    const delta1 = [47 - r1, 30 - c1];
    const delta2 = [29 - r2, 59 - c2];
    const delta3 = [56 - r3, 35 - c3];

    if (delta1[0] === delta2[0] && delta2[0] === delta3[0]) {
      console.log("Valid rotation found");
      console.log("2026:", r2026 + delta1[0], c2026 + delta1[1]);
      break;
    }
  }

  return 0;
};

export const test = () => {
  const example = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

  expect(partOne(example)).toBe(6);
  expect(partTwo(example)).toBe(0);
};
