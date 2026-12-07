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
const SMALL = Number.MIN_VALUE

describe("toNumber", function () {

  describe("Positive cases", function () {

    it("Case 1: toNumber(3.2) => 3.2)", function () {
      expect(toNumber(3.2)).to.equal(3.2);
    });

    it("Case 2: toNumber(number.MIN_VALUE) => 5e-324)", function () {
      expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324);
    });

    it("Case 3: toNumber(Infinity) => Infinity)", function () {
      expect(toNumber(Infinity)).to.equal(Infinity);
    });

    it("Case 4: toNumber('3.2') => 3.2)", function () {
      expect(toNumber('3.2')).to.equal(3.2);
    });

    it("Case 5: toNumber(Infinity) => Infinity)", function () {
      expect(toNumber(Infinity)).to.equal(Infinity);
    });

    it("Case 6: tonumber(Number.MAX_VALUE) => Number.MAX_VALUE)", function () {
      expect(toNumber(Number.MAX_VALUE)).to.equal(Number.MAX_VALUE);
    });
  });
});
