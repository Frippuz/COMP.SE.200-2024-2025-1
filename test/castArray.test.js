import { expect } from "chai";
import add from "../src/castArray.js";
import castArray from "../src/castArray.js";
/*
 * castArray(1)
 * // => [1]
 *
 * castArray({ 'a': 1 })
 * // => [{ 'a': 1 }]
 *
 * castArray('abc')
 * // => ['abc']
 *
 * castArray(null)
 * // => [null]
 *
 * castArray(undefined)
 * // => [undefined]
 *
 * castArray()
 * // => []
 *
 * const array = [1, 2, 3]
 * console.log(castArray(array) === array)
 * // => true
 */

describe("castArray", function () {
  describe("Documented inputs", function () {
    it("Case 1: castArray(1) should return [1]", function () {
      expect(castArray(1)).to.deep.equal([1]);
    });

    it("Case 2: castArray({ 'a': 1 }) should return [{ 'a': 1 }]", function () {
      expect(castArray({ a: 1 })).to.deep.equal([{ a: 1 }]);
    });

    it("Case 3: castArray('abc') should return ['abc']", function () {
      expect(castArray("abc")).to.deep.equal(["abc"]);
    });

    it("Case 4: castArray(null) should return [null]", function () {
      expect(castArray(null)).to.deep.equal([null]);
    });

    it("Case 5: castArray(undefined) should return [undefined]", function () {
      expect(castArray(undefined)).to.deep.equal([undefined]);
    });

    it("Case 6: castArray() should return []", function () {
      expect(castArray()).to.deep.equal([]);
    });

    it("Case 7: actual array as input should return same array as output", function () {
      const array = [1, 2, 3];
      expect(castArray(array)).to.equal(array);
    });

    it("Case 8: castArray() should return []", function () {
      const MAX_INT = Number.MAX_SAFE_INTEGER;
      expect(castArray(MAX_INT)).to.deep.equal([MAX_INT]);
    });
  });
});
