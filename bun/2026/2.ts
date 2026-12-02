import { expect } from "bun:test";
import { lines } from "../utils/input";

const distMap = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
};

type Color = keyof typeof distMap;

const distance = (instructions: Color[]) => {
  let current: Color = "r";
  let dist = 0;
  for (const next of instructions) {
    dist += distMap[current][next];
    current = next;
  }

  return dist;
};

export const partOne = (input: string) => {
  const instructions = input.split("") as Color[];
  return distance(instructions);
};

export const partTwo = (input: string) => {
  const instructions = input.split("") as Color[];

  const order = ["r", "v", "b", "g", "y", "o"];
  instructions.sort((a, b) => order.indexOf(a) - order.indexOf(b));

  return distance(instructions);
};

export const test = () => {
  const example = `obbvb`;
  const example2 = `roygbv`;
  const example3 = `vbgyor`;
  const example4 = `vvvvvv`;

  expect(partOne(example)).toBe(16);
  expect(partOne(example2)).toBe(11);
  expect(partOne(example3)).toBe(30);
  expect(partOne(example4)).toBe(35);
  expect(partTwo("rybryb")).toBe(32);
  expect(partTwo("vrvbvg")).toBe(33);
  expect(partTwo("groovyyoyo")).toBe(55);
  expect(partTwo("roygbvroygbvroygbv")).toBe(103);
};
