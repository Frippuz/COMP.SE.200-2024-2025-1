import { expect } from "chai";
import toNumber from "../src/toNumber.js";
/*
 * toNumber(3.2)
 * // => 3.2
 *
 * toNumber(Number.MIN_VALUE)
 * // => 5e-324
 *
 * toNumber(Infinity)
 * // => Infinity
 *
 * toNumber('3.2')
 * // => 3.2
 */

describe("toNumber", function () {
  describe("Positive cases", function () {
    //  --- Cases from docstring ---
    it("Case 1: toNumber(3.2) => 3.2)", function () {
      expect(toNumber(3.2)).to.equal(3.2);
    });

    it("Case 2: toNumber(Number.MIN_VALUE) => Number.MIN_VALUE)", function () {
      expect(toNumber(Number.MIN_VALUE)).to.equal(Number.MIN_VALUE);
    });

    it("Case 3: toNumber(Infinity) => Infinity)", function () {
      expect(toNumber(Infinity)).to.equal(Infinity);
    });

    it("Case 4: toNumber('3.2') => 3.2)", function () {
      expect(toNumber("3.2")).to.equal(3.2);
    });

    //  --- Other positive cases ---
    it("Case 5: toNumber(Number.MAX_VALUE) => Number.MAX_VALUE)", function () {
      expect(toNumber(Number.MAX_VALUE)).to.equal(Number.MAX_VALUE);
    });

    it("Case 6: toNumber(Number.MAX_SAFE_INTEGER) => Number.MAX_SAFE_INTEGER)", function () {
      expect(toNumber(Number.MAX_SAFE_INTEGER)).to.equal(
        Number.MAX_SAFE_INTEGER,
      );
    });

    it("Case 7: toNumber(Number.MIN_SAFE_INTEGER) => Number.MIN_SAFE_INTEGER)", function () {
      expect(toNumber(Number.MIN_SAFE_INTEGER)).to.equal(
        Number.MIN_SAFE_INTEGER,
      );
    });

    it("Case 8: toNumber(true) => 1)", function () {
      expect(toNumber(true)).to.equal(1);
    });

    it("Case 9: toNumber(false) => 0)", function () {
      expect(toNumber(false)).to.equal(0);
    });

    it("Case 10: toNumber(null) => 0)", function () {
      expect(toNumber(null)).to.equal(0);
    });

    it("Case 11: toNumber(-1) => -1)", function () {
      expect(toNumber(-1)).to.equal(-1);
    });

    it("Case 12: toNumber(Symbol.iterator) => NAN)", function () {
      expect(toNumber(Symbol.iterator)).to.be.NaN;
    });

    it("Case 13: toNumber(new Number(1) => 1)", function () {
      expect(toNumber(new Number(1))).to.equal(1);
    });

    it("Case 14: toNumber({}) => NAN)", function () {
      expect(toNumber({})).to.be.NaN;
    });

    it("Case 15: toNumber(function () {}) => NaN", function () {
      expect(toNumber(function () {})).to.be.NaN;
    });

    it("Case 16: toNumber([3]) => 3", function () {
      expect(toNumber([3])).to.equal(3);
    });

    it("Case 17: toNumber('0A') => 10)", function () {
      expect(toNumber('0x0A')).to.equal(10);
    });

  });

  describe("Negative cases", function () {
    it("Case 18: toNumber('Three') => 3)", function () {
      expect(toNumber("Three")).to.be.NaN;
    });

  });
});
