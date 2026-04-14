import { describe, expect, it } from "@jest/globals";
import {mult} from "../index"


describe("Testing multiplication function", () => {
    it("should return the product of 1 and 2 correctly", () => {
      expect(mult(1, 2)).toBe(2);
    });
    it("should return the product of -1 and -2 correctly", () => {
      expect(mult(-1, -2)).toBe(2);
    });
  });