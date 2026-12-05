import { expect } from 'chai';
import add from '../src/add.js';

// Test cases follow ANNEX D of the test plan (cases 1-8).
// MAX_INT refers to Number.MAX_SAFE_INTEGER.
const MAX_INT = Number.MAX_SAFE_INTEGER;

describe('add()', function () {

  describe('valid inputs', function () {

    it('Case 1: add(6, 4) should return 10', function () {
      expect(add(6, 4)).to.equal(10);
    });

    it('Case 2: add(10, 10) should return 20', function () {
      expect(add(10, 10)).to.equal(20);
    });

    it('Case 3: add(-10, 10) should return 0', function () {
      expect(add(-10, 10)).to.equal(0);
    });

    it('Case 4: add(0, -10) should return -10', function () {
      expect(add(0, -10)).to.equal(-10);
    });

    it('Case 5: add(MAX_INT, 0) should return MAX_INT', function () {
      expect(add(MAX_INT, 0)).to.equal(MAX_INT);
    });

  });

  describe('invalid inputs', function () {

    it('Case 6: add(MAX_INT, 1) should throw an error (return value exceeds safe integer range)', function () {
      expect(() => add(MAX_INT, 1)).to.throw();
    });

    it('Case 7: add(MAX_INT, MAX_INT) should throw an error (return value exceeds safe integer range)', function () {
      expect(() => add(MAX_INT, MAX_INT)).to.throw();
    });

    it('Case 8: add("test", 10) should throw an error (non-numeric input)', function () {
      expect(() => add('test', 10)).to.throw();
    });

  });

});
