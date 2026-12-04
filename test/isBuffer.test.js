import {expect} from 'chai'
import isBuffer from '../src/isBuffer.js'

describe('isBuffer', () => {

    const originalBuffer = globalThis.Buffer

    afterEach(() => {
        globalThis.Buffer = originalBuffer
    })
    
    /**
    it('return true for Buffer', async () => {
        const {default: isBuffer} = await import(`../src/isBuffer.js?case=withBuffer`)
        expect(isBuffer(Buffer.from('hello'))).to.equal(true)
        expect(isBuffer(Buffer.alloc(2))).to.equal(true)
    }) */

    it('return false for non-Buffer values', async () => {
        const {default: isBuffer} = await import(`../src/isBuffer.js?case=nonBuffer`)
        expect(isBuffer(new Uint8Array(2))).to.equal(false)
        expect(isBuffer({})).to.equal(false)
        expect(isBuffer('hello')).to.equal(false)
        expect(isBuffer(null)).to.equal(false)
        expect(isBuffer(undefined)).to.equal(false)
    })
        

    it('return false for missing exports/module', async () => {
        const testBuffer = Buffer.from('hello')
        globalThis.Buffer = undefined

        const {default: isBuffer} = await import('../src/isBuffer.js?case=noBuffer')
        expect(isBuffer(testBuffer)).to.equal(false)
    })

})