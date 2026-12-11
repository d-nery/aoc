import { expect } from "bun:test";
import { grid, lines } from "../utils/input";

const connectLeft = (s: string) => s === "L" || s === "-" || s === "F";
const connectRight = (s: string) => s === "J" || s === "-" || s === "7";
const connectTop = (s: string) => s === "F" || s === "|" || s === "7";
const connectBottom = (s: string) => s === "L" || s === "|" || s === "J";
const cantConnectLeft = (s: string) => s === "#" || s == null || s === "J" || s === "7" || s === "|";
const cantConnectRight = (s: string) => s === "#" || s == null || s === "F" || s === "L" || s === "|";
const cantConnectTop = (s: string) => s === "#" || s == null || s === "J" || s === "L" || s === "-";
const cantConnectBottom = (s: string) => s === "#" || s == null || s === "F" || s === "7" || s === "-";

const deduce = (grid: string[][]) => {
  const lines = grid.length;
  const cols = grid[0].length;

  for (let l = 0; l < lines; l++) {
    for (let c = 0; c < cols; c++) {
      if (grid[l][c] !== ".") {
        continue;
      }

      if (cantConnectLeft(grid[l][c - 1]) && cantConnectRight(grid[l][c + 1])) {
        grid[l][c] = "|";
        continue;
      }

      if (cantConnectTop(grid[l - 1]?.[c]) && cantConnectBottom(grid[l + 1]?.[c])) {
        grid[l][c] = "-";
        continue;
      }

      if (cantConnectTop(grid[l - 1]?.[c]) && cantConnectRight(grid[l][c + 1])) {
        grid[l][c] = "7";
        continue;
      }

      if (cantConnectTop(grid[l - 1]?.[c]) && cantConnectLeft(grid[l][c - 1])) {
        grid[l][c] = "F";
        continue;
      }

      if (cantConnectBottom(grid[l + 1]?.[c]) && cantConnectLeft(grid[l][c - 1])) {
        grid[l][c] = "L";
        continue;
      }

      if (cantConnectBottom(grid[l + 1]?.[c]) && cantConnectRight(grid[l][c + 1])) {
        grid[l][c] = "J";
        continue;
      }

      if (connectLeft(grid[l][c - 1]) && connectRight(grid[l][c + 1])) {
        grid[l][c] = "-";
        continue;
      }

      if (connectTop(grid[l - 1]?.[c]) && connectBottom(grid[l + 1]?.[c])) {
        grid[l][c] = "|";
        continue;
      }

      if (connectTop(grid[l - 1]?.[c]) && connectRight(grid[l][c + 1])) {
        grid[l][c] = "L";
        continue;
      }

      if (connectTop(grid[l - 1]?.[c]) && connectLeft(grid[l][c - 1])) {
        grid[l][c] = "J";
        continue;
      }

      if (connectBottom(grid[l + 1]?.[c]) && connectLeft(grid[l][c - 1])) {
        grid[l][c] = "7";
        continue;
      }

      if (connectBottom(grid[l + 1]?.[c]) && connectRight(grid[l][c + 1])) {
        grid[l][c] = "F";
        continue;
      }
    }
  }
};

const cost = (grid: string[][]) => {
  const lines = grid.length;
  const cols = grid[0].length;

  const cost = {
    "|": 2,
    "-": 3,
    F: 5,
    "7": 7,
    L: 11,
    J: 13,
  } as Record<string, number>;

  let sum = 0;
  for (let l = 0; l < lines; l++) {
    for (let c = 0; c < cols; c++) {
      sum += (cost[grid[l][c]] ?? 0) * (1 + l + 1000 * c);
    }
  }

  return sum;
};

const printChars = {
  "|": "|",
  "-": "-",
  F: "┌",
  "7": "┐",
  L: "└",
  J: "┘",
  "#": "■",
  ".": ".",
} as Record<string, string>;

const print = (grid: string[][]) => {
  for (const l of grid) {
    console.log(l.map((c) => printChars[c]).join(""));
  }
};

const fillGrid = (grid: string[][]) => {
  let curr = () => grid.map((l) => l.join("")).join("");
  let prev = "";

  while (prev !== curr()) {
    prev = curr();
    deduce(grid);
    console.log();
    print(grid);
  }
};

export const partOne = (input: string) => {
  const values = grid(input);
  print(values);

  fillGrid(values);

  return cost(values);
};

// #####################################################################################

const getSections = (grid: string[][]) => {
  const sections = [] as number[][];

  
};

export const partTwo = (input: string) => {
  const values = grid(input);
  const isFilled = () =>
    !values
      .map((l) => l.join(""))
      .join("")
      .includes(".");

  fillGrid(values);
  const sections = getSections(values);

  while (!isFilled()) {}

  return 0;
};

export const test = () => {
  const example = `...#..
......
F...F.
L..7..
......
...#..`;

  const example2 = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;

  //   expect(partOne(example)).toBe(1853455);
  expect(partOne(example2)).toBe(1853455);
  expect(partTwo(example)).toBe(662985);
  expect(partTwo(example2)).toBe(2663193);
};
