import { describe, it, expect } from "@jest/globals";
import { sum, mult } from "../index";

// this file is for testing the node.js calculator functions defined in index.ts

describe("Testing all the calculator functions", () => {
  describe("Testing sum function", () => {
    it("should return the sum of 1 and 2 correctly", () => {
      expect(sum(1, 2)).toBe(3);
    });
    it("should return the sum of -1 and -2 correctly", () => {
      expect(sum(-1, -2)).toBe(-3);
    });
  });

  // describe("Testing multiplication function", () => {
  //   it("should return the product of 1 and 2 correctly", () => {
  //     expect(mult(1, 2)).toBe(2);
  //   });
  //   it("should return the product of -1 and -2 correctly", () => {
  //     expect(mult(-1, -2)).toBe(2);
  //   });
  // });
});
