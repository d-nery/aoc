import { expect } from "bun:test";
import { lines } from "../utils/input";

export const partOne = (input: string, passExtra = 0) => {
  const values = lines(input);
  let seed = values[0].split(": ")[1];
  const start = Number(values[1].split(": ")[1]) + passExtra;
  const length = Number(values[2].split(": ")[1]);

  const process = (s: string, N: number) => {
    return (
      s +
      s
        .slice(N - 1, N + N - 1)
        .split("")
        .reverse()
        .join("")
    );
  };

  let N = 1;
  while (seed.length < start + length) {
    seed = process(seed, N);
    N++;
  }

  console.log(seed.slice(start - 1, start + length - 1));

  return 0;
};

export const partTwo = (input: string) => {
  const values = lines(input);
  let seed = values[0].split(": ")[1];
  const start = Number(values[1].split(": ")[1]) + 100000000000000;
  const length = Number(values[2].split(": ")[1]);

  // For an N, we have numbers in positions (0 index)
  // (size + N(N-1)/2) to (size + N(N+1)/2 - 1)
  const posToN = (pos: number, size: number) => {
    return Math.floor((1 + Math.sqrt(1 - 8 * size + 8 * pos)) / 2);
  };

  const NToRange = (N: number, size: number) => {
    return [size + (N * (N - 1)) / 2, size + (N * (N + 1)) / 2 - 1];
  };

  const charAtPos = (pos: number) => {
    if (pos < seed.length) {
      return seed[pos];
    }

    const N = posToN(pos, seed.length);
    const range = NToRange(N, seed.length);
    const d = range[1] - pos;

    return charAtPos(N + d - 1);
  };

  let ans = "";
  for (let i = 0; i < length; i++) {
    ans += charAtPos(start + i - 1);
  }

  console.log(ans);

  return 0;
};

export const test = () => {
  const example = `Seed: abcde
Password start: 60
Password length: 8`;

  // dceacbed
  expect(partOne(example)).toBe(0);

  // edebcaac
  expect(partTwo(example)).toBe(0);
};
