import { expect } from "bun:test";
import { grid, lines } from "../utils/input";

const printMap = (map: string[][], hl: [number, number][] = []) => {
  const reset = "\x1b[0m";
  const green = Bun.color("#22c55e", "ansi");

  const toPrint = map.map((l) => [...l]);

  for (const [hlx, hly] of hl) {
    const c = toPrint[hlx][hly];
    toPrint[hlx][hly] = `${green}${c}${reset}`;
  }

  const lines = toPrint.length;

  for (let l = 0; l < lines; l++) {
    console.log(toPrint[l].join(""));
  }
  console.log();
};

export const partOne = (input: string) => {
  const map = grid(input);
  const lines = map.length;
  const columns = map[0].length;

  let sqrs = 0;
  for (let l = 0; l < lines; l++) {
    for (let c = 0; c < columns; c++) {
      if (map[l][c] != "#") {
        continue;
      }

      // Next #
      for (let cc = c + 1; cc < columns; cc++) {
        if (map[l][cc] == "#") {
          const delta = cc - c;
          if (map[l + delta]?.[c] == "#" && map[l + delta]?.[cc] == "#") {
            sqrs++;
          }
        }
      }
    }
  }

  return sqrs;
};

export const partTwo = (input: string) => {
  const map = grid(input);
  const lines = map.length;
  const columns = map[0].length;

  //   printMap(map);

  let sqrs = 0;
  for (let l = 0; l < lines; l++) {
    for (let c = 0; c < columns; c++) {
      if (map[l][c] != "#") {
        continue;
      }

      for (let ll = l; ll < lines; ll++) {
        for (let cc = c + 1; cc < columns; cc++) {
          if (map[ll][cc] == "#") {
            const deltaC = cc - c;
            const deltaL = ll - l;
            if (map[l + deltaC]?.[c - deltaL] == "#" && map[l + deltaC + deltaL]?.[c + deltaC - deltaL] == "#") {
              sqrs++;
              //   printMap(map, [
              //     [l, c],
              //     [ll, cc],
              //     [l + deltaC, c - deltaL],
              //     [l + deltaC + deltaL, c + deltaC],
              //   ]);
            }
          }
        }
      }
    }
  }

  return sqrs;
};

export const test = () => {
  const example = `#...#
.....
.....
.....
#...#`;

  const example2 = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`;

  const example3 = `#####
#####
#####
#####
#####`;

  const example4 = `#######
#######
#######
#######
#######
#######
#######`;

  const example5 = `#.###
.##.#
##.##
.#.#.
.##.#`;

  const example6 = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;

  expect(partOne(example)).toBe(1);
  expect(partOne(example2)).toBe(2);
  expect(partOne(example3)).toBe(30);
  expect(partTwo(example)).toBe(1);
  expect(partTwo(example4)).toBe(196);
  expect(partTwo(example5)).toBe(5);
  expect(partTwo(example6)).toBe(6);
};
