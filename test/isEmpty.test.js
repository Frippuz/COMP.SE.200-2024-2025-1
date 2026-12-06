import {expect} from 'chai'
import isEmpty from '../src/isEmpty.js'

describe('isEmpty', () => {

    it('return true for null and primitive values', () => {
        expect(isEmpty(null)).to.equal(true)
        expect(isEmpty(undefined)).to.equal(true)
        expect(isEmpty(false)).to.equal(true)
        expect(isEmpty(true)).to.equal(true)
        expect(isEmpty(NaN)).to.equal(true)
        expect(isEmpty(0)).to.equal(true)
        expect(isEmpty(1)).to.equal(true)
    })

    it('return true for empty arrays', () => {
        expect(isEmpty([])).to.equal(true)
        expect(isEmpty('')).to.equal(true)
        expect(isEmpty(new Uint8Array(0))).to.equal(true)
    })

    it('return false for non-empty arrays', () => {
        expect(isEmpty([1, 2])).to.equal(false)
        expect(isEmpty('abc')).to.equal(false)
        expect(isEmpty({0: 'a'})).to.equal(false)
    })

    it('return true for empty map and set', () => {
        expect(isEmpty(new Map())).to.equal(true)
        expect(isEmpty(new Set())).to.equal(true)
    })

    it('return false for non-empty map and set', () => {
        expect(isEmpty(new Map([['a', 1]]))).to.equal(false)
        expect(isEmpty(new Set([1]))).to.equal(false)
    })

    it('return true for empty array like objects', () => {
        const emptyArguments = (function () {return arguments}) ()
        expect(isEmpty(emptyArguments)).to.equal(true)
    })

    it('return false for non-empty array like objects', () => {
        const emptyArguments = (function () {return arguments}) (1, 2)
        expect(isEmpty(emptyArguments)).to.equal(false)
    })

    it('check the performance with prototype objects', () => {
        function protoTest() {}
        expect(isEmpty(protoTest)).to.equal(true)

        protoTest.prototype.prop = 1
        expect(isEmpty(protoTest.prototype)).to.equal(false)
    })
})
