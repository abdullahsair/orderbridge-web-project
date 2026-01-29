import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { estimateETA } from '../utils/ordersUtil'
import axiosClient from "../axios-client";

export default function OrderConfirmation() {
  const { state } = useLocation()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    axiosClient.get('/orders')
      .then(({ data }) => {
        const mapped = data.map(o => ({
           ...o,
           id: o.order_number || o.id,
           date: o.created_at ? o.created_at.split('T')[0] : (o.date || new Date().toISOString().split('T')[0]),
           eta: estimateETA(o.created_at || new Date().toISOString())
        }))
         // Find the specific recent order if 'state.orderId' is passed
         if (state?.orderId) {
            const found = mapped.find(o => o.id == state.orderId || o.order_number == state.orderId)
            if (found) setOrder(found)
         } else {
            // Fallback or empty
         }
      })
      .catch(console.error)
  }, [state])

  if (!order) return <div className="container section">Order not found</div>

  return (
    <div className="container section">
      <div className="center">
        <div className="brand-mark" style={{ margin: '0 auto' }}>✓</div>
        <h1 className="mt-16">Thank you for your order</h1>
        <p id="msg" className="mt-8">Order ID {order.id} — Status: {order.status} — ETA: {order.eta || estimateETA(order.date)}</p>
        <div className="mt-16" style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link id="toOrders" className="btn btn-secondary" to="/orders">View Orders</Link>
          <Link id="toTrack" className="btn btn-primary" to={`/order-tracking?id=${encodeURIComponent(order.id)}`}>Track Order</Link>
        </div>
      </div>
      <section className="section" style={{ paddingTop: '32px' }}>
        <h2>Order summary</h2>
        <div id="summary" className="grid grid-2 mt-16">
          <div><strong>Order ID</strong><div>{order.id}</div></div>
          <div><strong>Date</strong><div>{order.date}</div></div>
          <div><strong>Status</strong><div>{order.status}</div></div>
          <div><strong>ETA</strong><div>{order.eta || estimateETA(order.date)}</div></div>
        </div>
      </section>
    </div>
  )
}

