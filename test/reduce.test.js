import {expect} from 'chai'
import reduce from '../src/reduce.js'

describe('reduce', () => {

    it('check arrayReduce performance with initial', () => {

        expect(reduce([2, 3], (sum, n) => sum + n, 0)).to.equal(5)
        expect(reduce([2, 3], (sum, n) => sum + n, 10)).to.equal(15)
        
        /**test also with single-element */
        expect(reduce([3], (sum, n) => sum + n, 10)).to.equal(13)
    })

    it('check arrayReduce performance without initial', () => {
        expect(reduce([2, 3], (sum, n) => sum +n)).to.equal(5)
        
        /**test also with single-element */
        expect(reduce([3], (sum, n) => sum + n)).to.equal(3)
    })

    it('check arrayReduce performance with undefined initial', () => {
        expect(reduce([2, 3], (sum, n) => sum +n, undefined)).to.be.NaN
    })

    it('check performance with Object and initial', () => {

        const input = { 'a': 10, 'b': 20, 'c': 10 }

        expect(reduce(input, (sum, value) => sum + value, 0)).to.equal(40)
        expect(reduce(input, (sum, value) => sum + value, 10)).to.equal(50)

        /**test also with single-element */
        expect(reduce({'a' : 10}, (sum, value) => sum + value, 10)).to.equal(20)
    })

    it('check performance with Object but without initial', () => {

        const input = { 'a': 10, 'b': 20, 'c': 10 }

        expect(reduce(input, (sum, value) => sum + value)).to.equal(40)

        /**test also with single-element */
        expect(reduce({'a' : 10}, (sum, value) => sum + value)).to.equal(10)
    })

    it('check performance with empty object and initial', () => {
        expect(reduce({}, (sum, value) => sum + value, 10)).to.equal(10)
    })

    it('check performance with empty array and initial', () => {
        expect(reduce([], (sum, value) => sum + value, 10)).to.equal(10)
    })

    it('check performance with empty object but no initial', () => {
        expect(reduce({}, (sum, value) => sum + value)).to.be.undefined
    })

    it('check performance with empty array but no initial', () => {
        expect(reduce([], (sum, value) => sum + value)).to.be.undefined
    })
})