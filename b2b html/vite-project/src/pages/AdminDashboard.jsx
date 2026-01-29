import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'
import axiosClient from "../axios-client";


export default function AdminDashboard() {
  const { user } = useStateContext()

  if (user && user.role !== 'admin') {
     return <Navigate to="/" />
  }

  const [vendors, setVendors] = useState([])
  const [orders, setOrders] = useState([])
  const [pendingProducts, setPendingProducts] = useState([])

  const API_URL = 'http://127.0.0.1:8000/api'

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = () => {
    // Vendors
    axiosClient.get('/vendors').then(({data}) => setVendors(data))
    
    // Orders
    axiosClient.get('/orders')
      .then(({ data }) => {
        const mapped = data.map(o => ({
          ...o,
          id: o.order_number || o.id,
          date: o.created_at ? o.created_at.split('T')[0] : (o.date || new Date().toISOString().split('T')[0]),
          total: parseFloat(o.total),
        }))
        setOrders(mapped.slice(0, 10))
      })
      .catch(console.error)

    // Products (Admin sees all, filter for pending)
    axiosClient.get('/admin/products')
      .then(({ data }) => {
        setPendingProducts(data.filter(p => !p.is_approved))
      })
      .catch(console.error)
  }

  const toggleVendorStatus = (id, currentStatus) => {
    if (!confirm(`Are you sure you want to ${currentStatus ? 'BAN' : 'UNBAN'} this user?`)) return
    axiosClient.put(`/users/${id}/toggle-status`)
      .then(() => {
        alert('User status updated')
        fetchData()
      })
      .catch(err => {
        console.error(err)
        alert('Failed to update status')
      })
  }

  const approveProduct = (id) => {
    if (!confirm('Approve this product?')) return
    axiosClient.put(`/products/${id}/approve`)
      .then(() => {
        alert('Product approved')
        fetchData()
      })
      .catch(err => {
        console.error(err)
        alert('Failed to approve product')
      })
  }

  const handleExport = () => {
    const csv = 'metric,value\nTop categories,"Men;Women;Accessories"'
    const blob = new Blob([csv], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'report.csv'
    a.click()
  }

  return (
    <div className="container section">
      <h1>Admin Dashboard</h1>
      <div className="grid grid-4 mt-16">
        <div className="feature">
          <div className="hint">Revenue (MTD)</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>$54,210</div>
        </div>
        <div className="feature">
          <div className="hint">Orders</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>{orders.length}</div>
        </div>
        <div className="feature">
          <div className="hint">Vendors</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>{vendors.length}</div>
        </div>
        <div className="feature">
          <div className="hint">Refunds</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>8</div>
        </div>
      </div>
      <div className="chart mt-16" aria-hidden="true"></div>
      <h2 className="mt-24">Reports</h2>
      <table className="table" id="report">
        <thead>
          <tr>
            <th>Metric</th>
            <th>Value</th>
            <th>Export</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Top categories</td>
            <td>Men, Women, Accessories</td>
            <td>
              <button className="btn btn-secondary" id="exp" onClick={handleExport}>Export CSV</button>
            </td>
          </tr>
        </tbody>
      </table>
      <h2 className="mt-24">Vendors</h2>
      <table className="table" id="vendors">
        <thead>
          <tr>
            <th>Name</th>
            <th>Products</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map(v => (
            <tr key={v.id}>
              <td>{v.first} {v.last}</td>
              <td>{v.products}</td>
              <td>{v.rating}★</td>
              <td>
                <span className={`badge ${v.is_active ? 'success' : 'danger'}`}>
                  {v.is_active ? 'Active' : 'Banned'}
                </span>
              </td>
              <td>
                <button 
                  className={`btn ${v.is_active ? 'btn-ghost' : 'btn-primary'}`}
                  style={{fontSize: '12px', padding: '4px 8px'}}
                  onClick={() => toggleVendorStatus(v.id, v.is_active)}
                >
                  {v.is_active ? 'Ban' : 'Unban'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-24">Pending Products</h2>
      {pendingProducts.length === 0 ? <p>No products awaiting approval.</p> : (
        <table className="table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingProducts.map(p => (
              <tr key={p.id}>
                <td>
                  <img src={p.image || 'https://via.placeholder.com/50'} alt={p.title} style={{width:'40px', height:'40px', objectFit:'cover', borderRadius:'4px'}} />
                </td>
                <td>{p.title}</td>
                <td>${parseFloat(p.price).toFixed(2)}</td>
                <td>
                  <button className="btn btn-primary" onClick={() => approveProduct(p.id)}>Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
      <h2 className="mt-24">Recent Orders</h2>
      <table className="table" id="adminOrders">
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
                <Link className="btn btn-ghost" to={`/order-tracking?id=${encodeURIComponent(o.id)}`}>Track</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

