import { expect } from "bun:test";
import { lines } from "../utils/input";

const common3 = (arr: number[], least = false) => {
  const amounts = {} as Record<number, number>;

  for (const n of arr) {
    amounts[n] ??= 0;
    amounts[n]++;
  }

  const sorted = Object.entries(amounts)
    .toSorted((a, b) => (least ? a[1] - b[1] : b[1] - a[1]))
    .slice(0, 3)
    .map((n) => Number(n[0]));

  return sorted.reduce((a, b) => a * b, 1);
};

export const partOne = (input: string) => {
  const values = lines(input);
  const ns = values.map(Number);
  return common3(ns);
};

export const partTwo = (input: string) => {
  const values = lines(input);
  const ns = values.map(Number);
  return common3(ns, true);
};

export const test = () => {
  const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

  expect(partOne(example)).toBe(186276);
  expect(partTwo(example)).toBe(193050);
};
