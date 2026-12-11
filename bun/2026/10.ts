import { expect } from "bun:test";
import { grid, lines } from "../utils/input";

const floodFill = (grid: string[][], from: [number, number], target: [number, number]) => {
  const distances = Array(grid.length)
    .fill(0)
    .map(() => Array(grid[0].length).fill(-1));

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const queue = [from];
  distances[from[0]][from[1]] = 0;

  while (queue.length) {
    const [x, y] = queue.shift()!;

    for (const [dx, dy] of directions) {
      const [nx, ny] = [x + dx, y + dy];

      if (grid[nx][ny] === "#") {
        continue;
      }

      if (distances[nx][ny] !== -1) {
        continue;
      }

      distances[nx][ny] = distances[x][y] + 1;
      queue.push([nx, ny]);
    }
  }

  return distances[target[0]][target[1]];
};

const findLeastInstructions = (region: string[][]) => {
  const lines = region.length;
  const cols = region[0].length;
  const robots = [] as [number, number][];
  const shelters = [] as [number, number][];

  for (let l = 0; l < lines; l++) {
    for (let c = 0; c < cols; c++) {
      if (region[l][c] === "@") {
        robots.push([l, c]);
      }

      if (region[l][c] === "S") {
        shelters.push([l, c]);
      }
    }
  }

  // Each region has similar sections, divided by a vertical wall
  // So we always found the corresponding shelters in the same order as the robots

  let sum = 0;
  for (let i = 0; i < robots.length; i++) {
    sum += floodFill(region, robots[i], shelters[i]);
  }

  return sum;
};

export const partOne = (input: string) => {
  const regions = input.split("\n\n").map((s) => grid(s));
  return regions.reduce((acc, r) => acc * findLeastInstructions(r), 1);
};

export const partTwo = (input: string) => {
  const values = lines(input);
  return 0;
};

export const test = () => {
  const example = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;

  expect(partOne(example)).toBe(48384);
  expect(partTwo(example)).toBe(11424);
};
