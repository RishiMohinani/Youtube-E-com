// Mirrors the cart page (Addcart.jsx): 50% off the stored price, plus 18% GST on the discounted subtotal.
const cartTotal = (items) => {
    const subtotal = items.reduce((acc, item) => acc + (Number(item.price) || 0), 0)
    const gst = subtotal === 0 ? 0 : Math.floor((subtotal / 2) * 0.18)
    return Math.floor(subtotal / 2 + gst)
}

module.exports = { cartTotal }
