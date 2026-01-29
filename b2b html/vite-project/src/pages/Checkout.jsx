import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";
import axiosClient from "../axios-client";
import { getCart, clearCart } from '../utils/cartUtil'
import { generateOrderId, saveOrder, estimateETA } from '../utils/ordersUtil'

export default function Checkout() {
  const [cart, setCart] = useState([])
  const [formData, setFormData] = useState({
    first: '',
    last: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    sameBill: true,
    baddress: '',
    method: 'Card (placeholder)'
  })
  const navigate = useNavigate()

  useEffect(() => {
    setCart(getCart())
  }, [])

  // API Base URL
  const API_URL = 'http://127.0.0.1:8000/api'

  const handleSubmit = async (e) => {
    e.preventDefault()
    const required = ['first', 'last', 'email', 'phone', 'address', 'city', 'state', 'zip']
    const missing = required.filter(id => !formData[id]?.trim())
    
    if (missing.length > 0) {
      const toast = document.getElementById('toast')
      if (toast) {
        toast.textContent = 'Please fill required fields'
        toast.classList.add('show')
        setTimeout(() => toast.classList.remove('show'), 2000)
      }
      return
    }

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
    const shipping = subtotal > 0 ? 8 : 0
    const tax = subtotal * 0.08
    const total = subtotal + shipping + tax
    // id generation on backend now, but we can generate FE ref if needed or use response
    
    const payload = {
      items: cart,
      customer_name: `${formData.first} ${formData.last}`,
      customer_email: formData.email,
      customer_phone: formData.phone,
      shipping_address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}`,
      billing_address: formData.sameBill
        ? `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}`
        : formData.baddress,
      payment_method: formData.method,
      total: total
    }

    try {
      const { data } = await axiosClient.post('/orders', payload)
      
      // Success
      clearCart() // Changed from setCart([]) and localStorage.removeItem('cart') to clearCart()
      const toast = document.getElementById('toast')
      if (toast) {
        toast.textContent = 'Order placed successfully!'
        toast.classList.add('show')
      }
      setTimeout(() => {
        navigate(`/order-confirmation?id=${encodeURIComponent(data.order_number || data.id || 'CONFIRMED')}`) // Adjusted to match original navigation logic
      }, 800)
      
    } catch (error) {
       console.error('Order error:', error)
       alert('Network error placing order.')
    }
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal > 0 ? 8 : 0
  const tax = subtotal * 0.08
  const grand = subtotal + shipping + tax

  return (
    <div className="container section">
      <h1>Checkout</h1>

      <section className="grid" style={{ gridTemplateColumns: '1.1fr .9fr', gap: '24px', alignItems: 'start' }}>
        <form id="checkoutForm" onSubmit={handleSubmit} noValidate>
          <h3>Shipping</h3>
          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="first">First name</label>
              <input
                id="first"
                className="input"
                required
                value={formData.first}
                onChange={(e) => setFormData({ ...formData, first: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="last">Last name</label>
              <input
                id="last"
                className="input"
                required
                value={formData.last}
                onChange={(e) => setFormData({ ...formData, last: e.target.value })}
              />
            </div>
          </div>
          <div className="field mt-16">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="field mt-16">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              className="input"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="field mt-16">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              className="input"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
          <div className="grid grid-3 mt-16">
            <div className="field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                className="input"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="state">State</label>
              <input
                id="state"
                className="input"
                required
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="zip">ZIP</label>
              <input
                id="zip"
                className="input"
                required
                value={formData.zip}
                onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-16">
            <label>
              <input
                type="checkbox"
                id="sameBill"
                checked={formData.sameBill}
                onChange={(e) => setFormData({ ...formData, sameBill: e.target.checked })}
              /> Billing same as shipping
            </label>
          </div>
          <fieldset id="billing" className="mt-16" disabled={formData.sameBill}>
            <legend>Billing</legend>
            <div className="field mt-8">
              <label htmlFor="baddress">Billing address</label>
              <input
                id="baddress"
                className="input"
                value={formData.baddress}
                onChange={(e) => setFormData({ ...formData, baddress: e.target.value })}
              />
            </div>
          </fieldset>

          <h3 className="mt-24">Payment</h3>
          <div className="field">
            <label htmlFor="method">Method</label>
            <select
              id="method"
              value={formData.method}
              onChange={(e) => setFormData({ ...formData, method: e.target.value })}
            >
              <option>Card (placeholder)</option>
              <option>Bank Transfer</option>
              <option>Cash on Delivery</option>
            </select>
            <div className="hint">Payment is mocked in this demo. Integrate gateway on backend.</div>
          </div>

          <button className="btn btn-primary mt-24" type="submit">Place order</button>
        </form>

        <aside aria-label="Order summary" className="field" style={{ position: 'sticky', top: '88px' }}>
          <h3>Order summary</h3>
          <div id="items">
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((i, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', margin: '8px 0' }}>
                  <span>{i.title} × {i.qty}</span>
                  <strong>${(i.price * i.qty).toFixed(2)}</strong>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div id="totals" className="mt-16">
              <div>Subtotal: <strong>${subtotal.toFixed(2)}</strong></div>
              <div>Shipping: <strong>${shipping.toFixed(2)}</strong></div>
              <div>Tax (8%): <strong>${tax.toFixed(2)}</strong></div>
              <hr style={{ borderColor: 'rgba(255,255,255,.08)' }} />
              <div>Total: <strong>${grand.toFixed(2)}</strong></div>
            </div>
          )}
        </aside>
      </section>
    </div>
  )
}

