import { expect } from "bun:test";
import { lines } from "../utils/input";
import { init, type RatNum } from "z3-solver";

export const partOne = (input: string) => {
  const values = lines(input).map((l) => l.split(" is "));
  const instructions = Object.fromEntries(values) as Record<string, string>;

  const getCoord = (location: string): [number, number] => {
    let res = instructions[location].match(/at (\d+),(\d+)/);
    if (res) {
      return [Number(res[1]), Number(res[2])];
    }

    res = instructions[location].match(/(-?\+?\d+),(-?\+?\d+) from (.+)/);
    if (res) {
      const dx = Number(res[1]);
      const dy = Number(res[2]);
      const target = res[3];

      const [x, y] = getCoord(target);
      return [x + dx, y + dy];
    }

    res = instructions[location].match(/between (.+) and (.+)/);
    if (res) {
      const [x1, y1] = getCoord(res[1]);
      const [x2, y2] = getCoord(res[2]);
      return [(x1 + x2) / 2, (y1 + y2) / 2];
    }

    return [0, 0];
  };

  console.log(getCoord("SHOVEL"));

  return 0;
};

export const partTwo = async (input: string) => {
  const values = lines(input).map((l) => l.split(" is "));

  const { Context } = await init();
  const Z3 = new Context("main");
  const solver = new Z3.Solver();

  for (const [k, v] of values) {
    const kX = Z3.Real.const(`${k}_x`);
    const kY = Z3.Real.const(`${k}_y`);

    let res = v.match(/at (\d+),(\d+)/);
    if (res) {
      solver.add(kX.eq(Number(res[1])));
      solver.add(kY.eq(Number(res[2])));
      continue;
    }

    res = v.match(/(-?\+?\d+),(-?\+?\d+) from (.+)/);
    if (res) {
      const tX = Z3.Real.const(`${res[3]}_x`);
      const tY = Z3.Real.const(`${res[3]}_y`);

      const dx = Number(res[1]);
      const dy = Number(res[2]);

      solver.add(kX.eq(tX.add(dx)));
      solver.add(kY.eq(tY.add(dy)));

      continue;
    }

    res = v.match(/between (.+) and (.+)/);
    if (res) {
      const t1X = Z3.Real.const(`${res[1]}_x`);
      const t1Y = Z3.Real.const(`${res[1]}_y`);

      const t2X = Z3.Real.const(`${res[2]}_x`);
      const t2Y = Z3.Real.const(`${res[2]}_y`);

      solver.add(kX.mul(2).eq(t1X.add(t2X)));
      solver.add(kY.mul(2).eq(t1Y.add(t2Y)));
    }
  }

  if ((await solver.check()) !== "sat") {
    console.log("Oh no!");
    return 0;
  }

  const model = solver.model();
  var xX = (model.get(Z3.Real.const("X_x")) as RatNum<"main">).value();
  var xY = (model.get(Z3.Real.const("X_y")) as RatNum<"main">).value();

  console.log(`${xX.numerator},${xY.numerator}`);
  return 0;
};

export const test = () => {
  const example = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

  expect(partOne(example)).toBe(0);
  expect(partTwo(example)).toBe(0);
};
