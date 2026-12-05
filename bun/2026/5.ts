import { expect } from "bun:test";
import { lines } from "../utils/input";
import { combinations } from "../utils/combinatorics";

const oct = (n: number) => {
  return parseInt(n.toString(8));
};

const repl = (n: number, from: number, to: number) => {
  return parseInt(n.toString().replaceAll(from.toString(), to.toString()));
};

const press = (v: number, buttonIdx: number) => {
  // buttons here: [*9] [bksp] [oct] [/2] [9] [0->1] [*7] [5] [1->9]
  switch (buttonIdx) {
    case 0:
      v *= 9;
      break;
    case 1:
      v = Math.floor(v / 10);
      break;
    case 2:
      v = oct(v);
      break;
    case 3:
      v = Math.floor(v / 2);
      break;
    case 4:
      v = v * 10 + 9;
      break;
    case 5:
      v = repl(v, 0, 1);
      break;
    case 6:
      v *= 7;
      break;
    case 7:
      v = v * 10 + 5;
      break;
    case 8:
      v = repl(v, 1, 9);
      break;
    default:
      throw "OOR";
  }

  return v;
};

export const partOne = (input: string, amt = 9, presser = press) => {
  let numbers = new Set<number>();

  // bksp first = noop, so "at most three" is respected
  for (let i0 = 0; i0 < amt; i0++) {
    for (let i1 = 0; i1 < amt; i1++) {
      for (let i2 = 0; i2 < amt; i2++) {
        let v = 0;
        v = presser(v, i0);
        v = presser(v, i1);
        v = presser(v, i2);
        numbers.add(v);
      }
    }
  }

  return [...numbers].reduce((a, b) => a + b, 0);
};

const visit = (value: number, amt: number, visited: Set<number>, presser: typeof press) => {
  const nexts = [];
  for (let btn = 0; btn < amt; btn++) {
    const new_v = presser(value, btn);

    if (new_v >= 10000 || visited.has(new_v)) {
      continue;
    }

    visited.add(new_v);
    nexts.push(new_v);
  }

  for (const n of nexts) {
    visit(n, amt, visited, presser);
  }
};

export const partTwo = (input: string, amt = 9, presser = press) => {
  let numbers = new Set<number>();
  numbers.add(0);

  visit(0, amt, numbers, presser);

  return [...numbers].reduce((a, b) => a + b, 0);
};

const press_ex = (v: number, buttonIdx: number) => {
  // buttons here: [9] [*9] [/2] [1->9] [oct] [bksp]
  switch (buttonIdx) {
    case 0:
      v = v * 10 + 9;
      break;
    case 1:
      v *= 9;
      break;
    case 2:
      v = Math.floor(v / 2);
      break;
    case 3:
      v = repl(v, 1, 9);
      break;
    case 4:
      v = oct(v);
      break;
    case 5:
      v = Math.floor(v / 10);
      break;
    default:
      throw "OOR";
  }

  return v;
};

export const test = () => {
  const example = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

  expect(partOne(example, 6, press_ex)).toBe(4268);
  expect(partTwo(example, 6, press_ex)).toBe(35332647);
};
