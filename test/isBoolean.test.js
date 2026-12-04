import { expect } from 'chai';
// import { isBoolean } from '../src/isBoolean.js';
import isBoolean from '../src/isBoolean.js';

describe('isBoolean()', function () {

  it('should return true for boolean true', function () {
    expect(isBoolean(true)).to.equal(true);
  });

  it('should return true for boolean false', function () {
    expect(isBoolean(false)).to.equal(true);
  });

  it('should return true for Boolean objects', function () {
    expect(isBoolean(new Boolean(true))).to.equal(true);
    expect(isBoolean(new Boolean(false))).to.equal(true);
  });

  it('should return false for null', function () {
    expect(isBoolean(null)).to.equal(false);
  });

  it('should return false for undefined', function () {
    expect(isBoolean(undefined)).to.equal(false);
  });

  it('should return false for numbers', function () {
    expect(isBoolean(1)).to.equal(false);
  });

  it('should return false for strings', function () {
    expect(isBoolean('true')).to.equal(false);
  });

  it('should return false for objects and arrays', function () {
    expect(isBoolean({})).to.equal(false);
    expect(isBoolean([])).to.equal(false);
  });

});
