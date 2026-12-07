import { expect } from "chai";
import every from "../src/every.js";
/*
 * Checks if `predicate` returns truthy for **all** elements of `array`.
 * Iteration is stopped once `predicate` returns falsey. The predicate is
 * invoked with three arguments: (value, index, array).
 *
 * **Note:** This method returns `true` for
 * [empty arrays](https://en.wikipedia.org/wiki/Empty_set) because
 * [everything is true](https://en.wikipedia.org/wiki/Vacuous_truth) of
 * elements of empty arrays.
 * every([true, 1, null, 'yes'], Boolean)
 * // => false
 */

describe("every", function () {
  describe("Positive cases", function () {
    it("Case 1: every([true, 1, null, 'yes'], Boolean)", function () {
      expect(every([true, 1, null, "yes"], Boolean)).to.equal(false);
    });

    it("Case 2: every([true, 1, null], Boolean)", function () {
      expect(every([true, 1], (a) => a)).to.equal(true);
    });

    it("Case 3: every([false, 1, null], Boolean)", function () {
      expect(every([false, 0], (a) => a)).to.equal(false);
    });

    it("Case 4: every([true, 1, null, 'yes'], (a) => a > 0)", function () {
      expect(every([true, 1, null, "yes"], (a) => a > 0)).to.equal(false);
    });

    it("Case 5: every([], null) => )", function () {
      expect(every([], null)).to.equal(true);
    });

  });

  describe("Negative cases", function () {
    it("Case 6: every([true, 1, null, 'yes'])", function () {
      expect(() => every([true, 1, null, "yes"])).to.throw(TypeError);
    });

    it("Case 7: every([true, 1, null, 'yes'], null)", function () {
      expect(() => every([true, 1, null, "yes"], null)).to.throw(TypeError);
    });
  });
});
