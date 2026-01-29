import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { estimateETA, STAGES } from '../utils/ordersUtil'
import axiosClient from "../axios-client";

const map = { Placed: 10, Processing: 30, Shipped: 60, 'Out for Delivery': 85, Delivered: 100 }
const icons = { Placed: '🧾', Processing: '🛠️', Shipped: '📦', 'Out for Delivery': '🚚', Delivered: '✅' }

export default function OrderTracking() {
  const [searchParams] = useSearchParams()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const id = searchParams.get('id')
    axiosClient.get('/orders')
      .then(({ data: all }) => {
        // Map and find
        const mapped = all.map(o => ({
          ...o,
          id: o.order_number || o.id,
          date: o.created_at ? o.created_at.split('T')[0] : (o.date || new Date().toISOString().split('T')[0]),
          eta: estimateETA(o.created_at || new Date().toISOString())
        }))
        
        const o = mapped.find(x => x.id.toString() === id) || mapped.find(x => x.id === parseInt(id)) || mapped[0]
        setOrder(o)
      })
      .catch(console.error)
  }, [searchParams])

  if (!order) return <div className="container section">Loading...</div>

  const status = order.status || 'Processing'
  const progress = map[status] || 30

  return (
    <div className="container section">
      <h1>Track Order</h1>
      <div id="header" className="mt-8">
        <strong>Order ID:</strong> <span id="oid">{order.id || '–'}</span> • <span id="ostatus">Status: {status}</span>
      </div>
      <div id="eta" className="hint mt-8">Estimated delivery: {order.eta || estimateETA(order.date || new Date().toISOString().slice(0, 10))}</div>
      <div className="mt-16">
        <div aria-hidden="true" id="progress" style={{ height: '10px', borderRadius: '999px', background: 'rgba(255,255,255,.08)', overflow: 'hidden' }}>
          <div id="bar" style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,var(--accent),var(--accent-warm))', transition: 'width .6s' }}></div>
        </div>
        <div id="stages" className="mt-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '8px', textAlign: 'center' }}>
          {STAGES.map(s => {
            const active = STAGES.indexOf(s) <= STAGES.indexOf(status)
            return (
              <div key={s}>
                <div style={{ fontSize: '22px' }}>{icons[s]}</div>
                <div style={{ fontSize: '12px', opacity: active ? 1 : 0.6 }}>{s}</div>
              </div>
            )
          })}
        </div>
      </div>
      <section className="section" style={{ paddingTop: '32px' }}>
        <h2>Support</h2>
        <p>If you need help with your delivery, contact support or message us on WhatsApp.</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link className="btn btn-secondary" to="/contact">Contact support</Link>
          <a className="btn btn-whatsapp" href="https://wa.me/1234567890" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </section>
    </div>
  )
}

