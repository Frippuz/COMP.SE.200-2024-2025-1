import {expect} from 'chai'

describe('isBuffer', () => {

    const originalBuffer = globalThis.Buffer

    afterEach(() => {
        globalThis.Buffer = originalBuffer
    })

    it('return true for Buffer using string', async () => {
        const {default: isBuffer} = await import(`../src/isBuffer.js?case=Buffer1`)
        expect(isBuffer(Buffer.from('hello'))).to.equal(true)
    })

    it('return true for Buffer using int', async () => {
        const {default: isBuffer} = await import(`../src/isBuffer.js?case=Buffer1a`)
        expect(isBuffer(Buffer.alloc(2))).to.equal(true)
    })

    it('return false for non-Buffer values', async () => {
        const {default: isBuffer} = await import(`../src/isBuffer.js?case=Buffer2`)
        expect(isBuffer(new Uint8Array(2))).to.equal(false)
        expect(isBuffer({})).to.equal(false)
        expect(isBuffer('hello')).to.equal(false)
        expect(isBuffer(null)).to.equal(false)
        expect(isBuffer(undefined)).to.equal(false)
    })


    it('return false when Buffer is unavailable', async () => {
        const testBuffer = Buffer.from('hello')
        globalThis.Buffer = undefined

        const {default: isBuffer} = await import('../src/isBuffer.js?case=Buffer3')
        expect(isBuffer(testBuffer)).to.equal(false)
    })

})
