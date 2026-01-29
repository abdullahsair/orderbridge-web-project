const KEY = 'cart'

export function getCart() {
  return JSON.parse(localStorage.getItem(KEY) || '[]')
}

export function setCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart))
}

export function addToCart(item) {
  const cart = getCart()
  const existing = cart.find(i => i.id === item.id && i.size === item.size)
  if (existing) {
    existing.qty += item.qty
  } else {
    cart.push(item)
  }
  setCart(cart)
}

export function removeFromCart(index) {
  const cart = getCart()
  cart.splice(index, 1)
  setCart(cart)
}

export function updateCartItem(index, qty) {
  const cart = getCart()
  cart[index].qty = Math.max(1, qty)
  setCart(cart)
}

export function clearCart() {
  setCart([])
}

