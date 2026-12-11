import { expect } from "bun:test";
import { lines } from "../utils/input";

export const partOne = (input: string) => {
  const instructions = lines(input);
  let acc = 2026;

  for (const inst of instructions) {
    if (!inst.includes("if")) {
      eval(inst);
      continue;
    }

    const [i, cond] = inst.split(" if ");
    if (Boolean(eval(cond))) {
      eval(i);
    }
  }

  return acc;
};

export const partTwo = (input: string) => {
  const values = lines(input);
  return 0;
};

export const test = () => {
  const example = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`;

  expect(partOne(example)).toBe(3545);
  expect(partTwo(example)).toBe(40);
};
