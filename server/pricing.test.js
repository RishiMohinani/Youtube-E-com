const assert = require('assert')
const { cartTotal } = require('./pricing')

assert.strictEqual(cartTotal([]), 0)
assert.strictEqual(cartTotal([{ price: 1000 }]), 590) // 500 + 90 GST
assert.strictEqual(cartTotal([{ price: 999 }, { price: 1 }]), 590)
assert.strictEqual(cartTotal([{ price: 333 }]), 195) // floor(166.5 + 29)
console.log('pricing ok')
