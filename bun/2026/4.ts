import { expect } from "bun:test";
import { lines } from "../utils/input";

const COLORS = ["r", "o", "y", "g", "b", "v"] as const;

const is_valid = (barcode: string, window_size: number) => {
  // Save known values in the window
  const window = new Array(window_size);

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    // any color so whatever
    if (color === "?") {
      continue;
    }

    const window_idx = i % window_size;
    if (window[window_idx] === undefined) {
      window[window_idx] = color;
      continue;
    }

    if (window[window_idx] !== color) {
      return false;
    }
  }

  return true;
};

const min_instructions = (barcode: string) => {
  let window_size = 1;
  for (; window_size <= barcode.length; window_size++) {
    if (is_valid(barcode, window_size)) {
      break;
    }
  }

  return window_size;
};

export const partOne = (input: string) => {
  const barcodes = lines(input);
  return barcodes.reduce((a, b) => a + min_instructions(b), 0);
};

export const partTwo = (input: string) => {
  const barcode = input.replaceAll("\n", "");
  return min_instructions(barcode);
};

export const test = () => {
  const example = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

  const example2 = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;

  expect(partOne(example)).toBe(16);
  expect(partTwo(example2)).toBe(16);
};
