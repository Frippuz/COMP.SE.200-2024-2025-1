import {expect} from 'chai'
import memoize from '../src/memoize.js'

describe('memoize', () => {


    it('chechk the performance on repeated calls with same argument', () => {
        let callCount = 0
        /**test function for memoize */
        const addOne = memoize((x) => {
            callCount ++
            return x + 1
        })

        expect(addOne(5)).to.equal(6)
        expect(addOne(5)).to.equal(6)
        expect(callCount).to.equal(1) /**check call count */
    })

    it('check the performance on repeated calls with different arguments', () => {
        let callCount = 0
        const addOne = memoize((x) => {
            callCount ++
            return x + 1
        })

        expect(addOne(5)).to.equal(6)
        expect(addOne(7)).to.equal(8)
        expect(callCount).to.equal(2)
    })

    it('check repeated call with multiple arguments without resolver', () => {
        let callCount = 0
        const addOne = memoize((x, y) => {
            callCount ++
            return x +1
        })

        expect(addOne(6, 1)).to.equal(7)
        expect(addOne(6, 2)).to.equal(7)
        expect(callCount).to.equal(1)
    })

    it('check repeated calls with multiple argument with resolver', () => {
        let callCount = 0
        const add = memoize((x, y) => {
            callCount ++
            return x + y
        },
        (x, y) => `${x}-${y}`
    )

    expect(add(6, 1)).to.equal(7)
    expect(add(6, 2)).to.equal(8)
    expect(callCount).to.equal(2)
    })

    it('check falsy and undefined return values', () => {
        let callCount = 0
        const returnFalsy = memoize((input) => {
            callCount ++
            if(input == 'u') return undefined
            if(input == 'f') return false
            if(input == 'n') return null
            return 0
        })

        expect(returnFalsy('u')).to.equal(undefined)
        expect(returnFalsy('u')).to.equal(undefined)

        expect(returnFalsy('f')).to.equal(false)
        expect(returnFalsy('f')).to.equal(false)

        expect(returnFalsy('n')).to.equal(null)
        expect(returnFalsy('n')).to.equal(null)

        expect(returnFalsy('zero')).to.equal(0)
        expect(returnFalsy('zero')).to.equal(0)

        expect(callCount).to.equal(4)
    })

    it('throw a TypeError if func is not Function', () => {
        expect(() => memoize(123)).to.throw(TypeError, 'Expected a function')
        expect(() => memoize('func')).to.throw(TypeError, 'Expected a function')
        expect(() => memoize(null)).to.throw(TypeError, 'Expected a function')
    })

    it('throw a TypeError if funct in not Function, with resolver', () => {
        const testFunc = (x) => x
        expect(() => memoize(testFunc, 123)).to.throw(TypeError, 'Expected a function')
        expect(() => memoize(testFunc, 'func')).to.throw(TypeError, 'Expected a function')
    })  

    it('check ||Map backup performance when memoize.Chace is null', () => {
        const originalCache = memoize.Cache
        memoize.Cache = null

        const addOne = memoize((x) => x +1)
        expect(addOne(2)).to.equal(3)
        expect(addOne.cache).to.be.an.instanceOf(Map)

        memoize.Cache = originalCache
    })

    it('keep existing cache when custom cache.set return undefined', () => {
        const originalCache = memoize.Cache

        /**custom cache to  have set() performing has(key), 
         * get(key), but still return undefined*/
        memoize.Cache = function () {
            const store = new Map()
            return {
                has: (k) => store.has(k),
                get: (k) => store.get(k),
                set: (k, v) => {store.set(k, v)}
            }
        }

        const addOne = memoize((x) => x + 1)
        expect(addOne(2)).to.equal(3)
        expect(addOne(2)).to.equal(3)

        memoize.Cache = originalCache
    })


})