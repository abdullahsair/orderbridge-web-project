import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { estimateETA } from '../utils/ordersUtil'
import axiosClient from "../axios-client";

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const navigate = useNavigate()

  // The API_URL is no longer needed if axiosClient is configured with a base URL
  // const API_URL = 'http://127.0.0.1:8000/api'

  useEffect(() => {
    axiosClient.get('/orders')
      .then(({ data }) => {
        // Map API response to UI model
        const mapped = data.map(o => ({
          ...o,
          id: o.order_number || o.id,
          date: o.created_at ? o.created_at.split('T')[0] : (o.date || new Date().toISOString().split('T')[0]),
          total: parseFloat(o.total),
          eta: estimateETA(o.created_at || new Date().toISOString()),
          // fallback for items if not structured correctly, though controller should send them
          items: o.items || [] 
        }))
        setOrders(mapped)
      })
      .catch(console.error)
  }, [])

  const openDetail = (order) => {
    setSelectedOrder(order)
  }

  const closeDetail = () => {
    setSelectedOrder(null)
  }

  const map = { Placed: 10, Processing: 30, Shipped: 60, 'Out for Delivery': 85, Delivered: 100 }

  return (
    <div className="container section">
      <h1>Orders</h1>
      <table className="table" id="ordersTable">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.date}</td>
              <td>{o.status}</td>
              <td>${o.total?.toFixed(2) || '0.00'}</td>
              <td>
                <div className="table-actions">
                  <button className="btn btn-secondary" onClick={() => openDetail(o)}>View</button>
                  <Link className="btn btn-ghost" to={`/order-tracking?id=${encodeURIComponent(o.id)}`}>Track</Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedOrder && (
        <div
          id="orderDetail"
          className="modal open"
          aria-hidden="false"
          role="dialog"
          aria-label="Order detail"
          onClick={(e) => {
            if (e.target.id === 'orderDetail') closeDetail()
          }}
        >
          <div className="dialog">
            <h3 id="odTitle">Order {selectedOrder.id}</h3>
            <div id="odMeta" className="hint">Status: {selectedOrder.status}</div>
            <div id="odItems">
              {selectedOrder.items?.map((i, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
                  <span>{i.title || i.product_name} × {i.qty || i.quantity}</span>
                  <strong>${(parseFloat(i.price || 0) * (i.qty || i.quantity)).toFixed(2)}</strong>
                </div>
              ))}
            </div>
            <div className="mt-16">
              <div>Delivery progress</div>
              <div id="progress" style={{ height: '10px', borderRadius: '999px', background: 'rgba(255,255,255,.08)', overflow: 'hidden' }}>
                <div id="bar" style={{ height: '100%', width: `${map[selectedOrder.status] || 30}%`, background: 'linear-gradient(90deg,var(--accent),var(--accent-warm))', transition: 'width .6s' }}></div>
              </div>
            </div>
            <div className="mt-8 hint" id="odEta">ETA: {selectedOrder.eta || 'N/A'}</div>
            <div className="mt-16" style={{ height: '180px', border: '1px solid rgba(255,255,255,.08)', borderRadius: '12px', display: 'grid', placeItems: 'center' }}>
              Map placeholder
            </div>
            <div className="mt-16" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Link className="btn btn-secondary" to={`/order-tracking?id=${encodeURIComponent(selectedOrder.id)}`}>Track Order</Link>
              <button className="btn btn-secondary" onClick={closeDetail}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

