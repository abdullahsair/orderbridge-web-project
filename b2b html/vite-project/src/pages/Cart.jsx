import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getCart, removeFromCart, updateCartItem } from '../utils/cartUtil'

export default function Cart() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    setCart(getCart())
  }, [])

  const handleRemove = (index) => {
    removeFromCart(index)
    setCart(getCart())
  }

  const handleQtyChange = (index, qty) => {
    const newQty = Math.max(1, parseInt(qty) || 1)
    const item = cart[index]

    if (item.stock && newQty > item.stock) {
      alert(`Sorry, only ${item.stock} items available for ${item.title}`)
      return
    }

    updateCartItem(index, newQty)
    setCart(getCart())
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal > 0 ? 8 : 0
  const tax = subtotal * 0.08
  const grand = subtotal + shipping + tax

  return (
    <div className="container section">
      <h1>Your Cart</h1>

      <section className="grid" style={{ gridTemplateColumns: '1.2fr .8fr', gap: '24px', alignItems: 'start' }}>
        <div>
          <table className="table" aria-describedby="cartSummary">
            <thead>
              <tr>
                <th>Item</th>
                <th>Size</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <img src={item.image} alt={item.title} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />
                    <div>{item.title}</div>
                  </td>
                  <td>{item.size || '-'}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <input
                      aria-label="Quantity"
                      type="number"
                      min="1"
                      max={item.stock}
                      className="input"
                      value={item.qty}
                      style={{ width: '80px' }}
                      onChange={(e) => handleQtyChange(idx, e.target.value)}
                    />
                  </td>
                  <td>${(item.price * item.qty).toFixed(2)}</td>
                  <td>
                    <button className="icon-btn" aria-label="Remove" onClick={() => handleRemove(idx)}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {cart.length === 0 && <p id="emptyMsg" className="mt-16">Your cart is empty.</p>}
          <Link to="/products" className="btn btn-ghost mt-16">Continue shopping</Link>
        </div>
        <aside aria-label="Order summary" className="field" style={{ position: 'sticky', top: '88px' }}>
          <h3>Order summary</h3>
          <div className="field">
            <label htmlFor="coupon">Coupon</label>
            <input id="coupon" className="input" placeholder="Enter code" />
          </div>
          <div className="mt-16">
            {cart.length > 0 && (
              <div aria-live="polite">
                <div>Subtotal: <strong>${subtotal.toFixed(2)}</strong></div>
                <div>Shipping: <strong>${shipping.toFixed(2)}</strong></div>
                <div>Tax (8%): <strong>${tax.toFixed(2)}</strong></div>
                <hr style={{ borderColor: 'rgba(255,255,255,.08)' }} />
                <div>Total: <strong>${grand.toFixed(2)}</strong></div>
              </div>
            )}
          </div>
          <Link to="/checkout" className="btn btn-primary mt-16">Proceed to checkout</Link>
        </aside>
      </section>
    </div>
  )
}

