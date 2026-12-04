import {expect} from 'chai'
import get from '../src//get.js'

describe('get', () => {

    const testObject = {
        user: {
            id: '0001',
            name: 'Milla Meikalainen'
        },
        orders: [
            {
                orderID: '1234',
                items: [
                    {product: 'soap', amount: 1},
                    {product: 'apple', amount: 5}
                ],
                address: undefined,
                shipped: false
            }

        ]
    }

    it('resolve nested value with string path', () => {
        expect(get(testObject,'user.name')).to.equal('Milla Meikalainen')
    })

    it('resolve nested value with array path', () => {
        expect(get(testObject, ['orders', '0', 'items', '1', 'amount'])).to.equal(5)
    })

    it('return defaultValue with missing property in path', () => {
        expect(get(testObject, 'user.email', 'default')).to.equal('default')
    })

    it('return defaultValue when out of-bound index', () => {
        expect(get(testObject, ['orders', '1', 'items', '1', 'amount'], 'default')).to.equal('default')
    })

    it('return defaultValue when null or undefined object', () => {
        expect(get(null, 'user.name', 'default')).to.equal('default')
        expect(get(undefined, 'user.name', 'default')).to.equal('default')
    })

    it('return undefined with unresolved path and missing defaultValue', () => {
        expect(get(testObject, 'user.email')).to.be.undefined
    })

    it('return undefined with out of-bound index and missing default value', () => {
        expect(get(testObject, ['orders', '1', 'items', '1', 'amount'])).to.be.undefined
    })

    it('return undefined with null or undefined object and missign defaulValue', () => {
        expect(get(null, 'user.name')).to.be.undefined
        expect(get(undefined, 'user.name')).to.be.undefined
    })

    it('return defaultValue when path is empty string', () => {
        expect(get(testObject, '', 'default')).to.equal('default')
    })

    it('return defaultValue when path is empty array', () => {
        expect(get(testObject, [], 'default')).to.equal('default')
    })

    it('return undefined with empty string path and missing defaultValue', () => {
        expect(get(testObject, '')).to.be.undefined
    })

    it('return undefined with empty array path and missing defaultValue', () => {
        expect(get(testObject, [])).to.be.undefined
    })

    it('return valid false value instead of defaultValue', () => {
        expect(get(testObject, 'orders[0].shipped', 'default')).to.equal(false)
    })

    it('return defaultValue for undefined resolved value', () => {
        expect(get(testObject, 'orders[0].address', 'default')).to.equal('default')
    })
})