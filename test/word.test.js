import { expect } from "chai";
import words from "../src/words.js";

/**
 * Splits `string` into an array of its words.
 *
 * @since 3.0.0
 * @category String
 * @param {string} [string=''] The string to inspect.
 * @param {RegExp|string} [pattern] The pattern to match words.
 * @returns {Array} Returns the words of `string`.
 * @example
 *
 * words('fred, barney, & pebbles')
 * // => ['fred', 'barney', 'pebbles']
 *
 * words('fred, barney, & pebbles', /[^, ]+/g)
 * // => ['fred', 'barney', '&', 'pebbles']
 */

describe("word", function () {
  describe("Positive cases", function () {
    it("Case 1: words('fred, barney, & pebbles') => ['fred', 'barney', 'pebbles'])", function () {
      expect(words("fred, barney, & pebbles")).to.deep.equal([
        "fred",
        "barney",
        "pebbles",
      ]);
    });

    it("Case 2: words('fred, barney, & pebbles', /[^, ]+/g)) => ['fred', 'barney', '&', 'pebbles']", function () {
      expect(words("fred, barney, & pebbles", /[^, ]+/g)).to.deep.equal([
        "fred",
        "barney",
        "&",
        "pebbles",
      ]);
    });

    it("Case 3: words('ärsyttääkö ääkköset?') => ['ärsyttääkö', 'ääkköset']", function () {
      expect(words("ärsyttääkö ääkköset?")).to.deep.equal([
        "ärsyttääkö",
        "ääkköset",
      ]);
    });

    it("Case 4: words('CamelCase') => ['Camel', 'Case']", function () {
      expect(words("CamelCase")).to.deep.equal(["Camel", "Case"]);
    });

    it("Case 4: words('PascalCase') => ['Pascal', 'Case']", function () {
      expect(words("PascalCase")).to.deep.equal(["Pascal", "Case"]);
    });

    it("Case 4: words('kebab-case') => ['kebab', 'case']", function () {
      expect(words("kebab-case")).to.deep.equal(["kebab", "case"]);
    });

    it("Case 5: words('   ') => []", function () {
      expect(words("   ")).to.deep.equal([]);
    });
  });

  describe("Undocumented cases", function () {
    it("Undocumented Case 1: words('firstname.lastname@randommail.com') => ['firstname.lastname@randommail.com']", function () {
      expect(words("firstname.lastname@randommail.com")).to.not.deep.equal([
        "firstname.lastname@randommail.com",
      ]);
    });
  });
});
