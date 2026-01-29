import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'
import { getAllOrders } from '../utils/ordersUtil'
import axiosClient from "../axios-client";

export default function VendorDashboard() {
  const [items, setItems] = useState([])
  const [orders, setOrders] = useState([])
  const [quotes, setQuotes] = useState([])
  const [itemsSold, setItemsSold] = useState(new Map())
  const [currentPage, setCurrentPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState(null)
  const [formData, setFormData] = useState({ title: '', price: '', stock: '', image: null })
  const [searchKey, setSearchKey] = useState('')
  const itemsPerPage = 10

  // API Base URL - Managed by axiosClient now
  // const API_URL = 'http://127.0.0.1:8000/api'
  
  const { user } = useStateContext()

  if (user && user.role !== 'vendor' && user.role !== 'admin') {
     return <Navigate to="/" />
  }

  useEffect(() => {
    if (user && (user.role === 'vendor' || user.role === 'admin')) {
      fetchProducts()
      fetchOrders()
      fetchQuotes()
    }
  }, [user])

  const fetchProducts = () => {
    // Fetch ONLY this vendor's products
    axiosClient.get('/products?my_products=1')
      .then(({ data }) => setItems(data))
      .catch(error => console.error('Error fetching products:', error))
  }

  const fetchOrders = () => {
    axiosClient.get('/orders')
      .then(({ data }) => {
        const orderList = data
        setOrders(orderList)

        // Calculate Items Sold
        const sold = new Map()
        orderList.forEach(order => {
          if (Array.isArray(order.items)) {
            order.items.forEach(item => {
               const title = item.product_name || item.title || 'Unknown' 
               const qty = parseInt(item.quantity || item.qty || 0)
               const price = parseFloat(item.price || 0)
               
               const current = sold.get(title) || { quantity: 0, revenue: 0 }
               sold.set(title, {
                 quantity: current.quantity + qty,
                 revenue: current.revenue + (qty * price)
               })
            })
          }
        })
        setItemsSold(sold)
      })
      .catch(error => console.error("Error fetching orders:", error))
  }

  const fetchQuotes = () => {
    axiosClient.get('/quotes')
      .then(({ data }) => setQuotes(data))
      .catch(error => console.error("Error fetching quotes:", error))
  }

  const submitOffer = (id) => {
    const input = document.getElementById(`offer-${id}`)
    if (!input || !input.value) return alert("Please enter a price")

    axiosClient.put(`/quotes/${id}`, { vendor_offer: input.value })
      .then(() => {
        alert("Offer sent!")
        fetchQuotes()
      })
      .catch(() => alert("Error sending offer"))
  }

  const handleSearch = (key) => {
    setSearchKey(key)
    if (key.length > 0) {
      axiosClient.get(`/products/search/${key}`)
        .then(({ data }) => setItems(data))
        .catch(error => console.error('Error searching products:', error))
    } else {
      fetchProducts()
    }
  }

  const openModal = (p = {}, idx = null) => {
    setFormData({ title: p.title || '', price: p.price || '', stock: p.stock || '', image: null })
    setEditingIndex(idx) 
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingIndex(null)
    setFormData({ title: '', price: '', stock: '', image: null })
  }

  const saveProduct = () => {
    const data = new FormData()
    data.append('title', formData.title)
    data.append('price', formData.price)
    data.append('stock', formData.stock)
    if (formData.image) {
      data.append('image', formData.image)
    }

    if (editingIndex !== null) {
      // Update existing product
      const product = items[editingIndex]
      data.append('_method', 'PUT') // Method spoofing for Laravel to handle file upload on PUT via POST

      axiosClient.post(`/products/${product.id}`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      .then(({ data: updatedProduct }) => {
        const newItems = [...items]
        newItems[editingIndex] = updatedProduct
        setItems(newItems)
        closeModal()
        alert('Product updated successfully!')
      })
      .catch(handleError)

    } else {
      // Create new product
      axiosClient.post('/products', data, {
          headers: { "Content-Type": "multipart/form-data" } 
      })
        .then(({ data: newProduct }) => {
          setItems([...items, newProduct])
          closeModal()
          alert('Product created successfully!')
        })
        .catch(handleError)
    }
  }

  const handleError = (error) => {
    const response = error.response
    console.error('Operation failed:', response ? response.data : error)
    alert(`Failed: ${response && response.data.message ? response.data.message : 'Unknown error'}`)
  }

  const deleteProduct = (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    axiosClient.delete(`/products/${id}`)
      .then(() => {
        setItems(items.filter(item => item.id !== id))
      })
      .catch(error => console.error('Error deleting product:', error))
  }

  const updateOrderStatus = (id, status) => {
    if (!confirm(`Mark order as ${status}?`)) return
    
    axiosClient.put(`/orders/${id}`, { status })
      .then(() => {
        alert(`Order marked as ${status}`)
        fetchOrders()
      })
      .catch(handleError)
  }

  const totalPages = Math.ceil(orders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedOrders = orders.slice(startIndex, startIndex + itemsPerPage)

  const sortedItemsSold = Array.from(itemsSold.entries())
    .sort((a, b) => b[1].quantity - a[1].quantity)

  return (
    <div className="container section">
      <h1>Vendor Dashboard</h1>
      <div className="grid grid-3 mt-16">
        <div className="feature">
          <div className="hint">Sales (Total)</div>
          <div style={{ fontSize: '28px', fontWeight: 700 }}>
            ${Array.from(itemsSold.values()).reduce((acc, curr) => acc + curr.revenue, 0).toFixed(2)}
          </div>
        </div>
        <div className="feature">
          <div className="hint">Orders</div>
          <div style={{ fontSize: '28px', fontWeight: 700 }}>{orders.length}</div>
        </div>
        <div className="feature">
          <div className="hint">Top Product</div>
          <div style={{ fontSize: '18px', fontWeight: 600 }}>
             {sortedItemsSold[0]?.[0] || 'N/A'}
          </div>
        </div>
      </div>
      <div className="chart mt-16" aria-hidden="true"></div>
      
      <div className="flex justify-between items-end mt-24">
        <h2>Products</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="input" 
            style={{ width: '200px' }}
            value={searchKey}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <button className="btn btn-secondary" onClick={() => openModal()}>Add product</button>
        </div>
      </div>

      <table className="table mt-8" id="prodTable">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>
                {p.image ? (
                   <img src={p.image} alt={p.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                ) : (
                   <div style={{ width: '40px', height: '40px', background: '#eee', borderRadius: '4px' }}></div>
                )}
              </td>
              <td>{p.title}</td>
              <td>${parseFloat(p.price).toFixed(2)}</td>
              <td>{p.stock}</td>
              <td>
                 <span className={`badge ${p.is_approved ? 'success' : 'warning'}`} style={{fontSize:'12px'}}>
                    {p.is_approved ? 'Live' : 'Pending'}
                 </span>
              </td>
              <td>
                <div className="table-actions">
                  <button className="btn btn-secondary" onClick={() => openModal(p, items.indexOf(p))}>Edit</button>
                  <button className="btn btn-ghost" onClick={() => deleteProduct(p.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">No products found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-24">
        <h2>All Orders</h2>
        {/* Pagination controls... */}
      </div>
      <div className="table-responsive">
        <table className="table mt-8" id="ordersTable">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Items</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No orders found</td>
              </tr>
            ) : (
              paginatedOrders.map(order => (
                <tr key={order.id}>
                  <td>{order.order_number || order.id}</td>
                  <td>{new Date(order.created_at || order.date).toLocaleDateString()}</td>
                  <td>
                    <div>{order.customer_name || 'Guest'}</div>
                    <div style={{ fontSize: '12px', opacity: 0.7 }}>{order.customer_email}</div>
                  </td>
                  <td><span className="status-badge">{order.status}</span></td>
                  <td>
                    {order.items?.map(item => `${item.product_name} (${item.quantity}x)`).join(', ') || 'N/A'}
                  </td>
                  <td>${parseFloat(order.total).toFixed(2)}</td>
                  <td>
                    {order.status !== 'cancelled' && order.status !== 'shipped' && (
                      <div className="table-actions">
                        <button className="btn btn-secondary" onClick={() => updateOrderStatus(order.id, 'shipped')}>Ship</button>
                        <button className="btn btn-ghost" onClick={() => updateOrderStatus(order.id, 'cancelled')}>Cancel</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="flex justify-between items-center mt-24">
        <h2>Quotations</h2>
      </div>
      <div className="table-responsive">
      <div className="table-responsive">
        <table className="table mt-8" id="quotesTable">
          <thead>
            <tr>
              <th>Company</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Details</th>
              <th>Offer ($)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
             {quotes.length === 0 ? (
               <tr><td colSpan="6" className="text-center">No quotations found</td></tr>
             ) : (
               quotes.map(q => (
                 <tr key={q.id}>
                   <td>
                      <div>{q.company}</div>
                      <div style={{ fontSize: '11px', opacity: 0.7 }}>{q.email}</div>
                   </td>
                   <td>{q.category}</td>
                   <td>{q.quantity} ({q.tier})</td>
                   <td>
                      {q.file_path ? <a href={`http://127.0.0.1:8000/storage/${q.file_path}`} target="_blank" style={{textDecoration:'underline'}}>View File</a> : '-'}
                      <div style={{fontSize:'12px', maxWidth:'150px'}}>{q.details}</div>
                   </td>
                   <td>
                      {q.status === 'offered' || q.vendor_offer ? (
                         <strong>${parseFloat(q.vendor_offer || 0).toFixed(2)}</strong>
                      ) : (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <input 
                            type="number" 
                            id={`offer-${q.id}`}
                            className="input" 
                            style={{ padding: '4px', width: '80px', height: '32px' }}
                            placeholder="0.00"
                          />
                          <button className="btn btn-secondary" style={{ padding: '4px 8px', height: '32px' }} onClick={() => submitOffer(q.id)}>Send</button>
                        </div>
                      )}
                   </td>
                   <td>
                      <span className={`status-badge ${q.status === 'offered' ? 'completed' : 'pending'}`}>
                        {q.status || 'pending'}
                      </span>
                   </td>
                 </tr>
               ))
             )}
          </tbody>
        </table>
      </div>
      </div>

      <h2 className="mt-24">Items Sold (Metrics)</h2>
      <div className="table-responsive">
        <table className="table mt-8" id="itemsSoldTable">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity Sold</th>
              <th>Total Revenue</th>
            </tr>
          </thead>
          <tbody>
            {sortedItemsSold.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">No items sold yet</td>
              </tr>
            ) : (
              sortedItemsSold.map(([title, data]) => (
                <tr key={title}>
                  <td>{title}</td>
                  <td>{data.quantity}</td>
                  <td>${data.revenue.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          id="modal"
          className="modal open"
          aria-hidden="false"
          onClick={(e) => {
            if (e.target.id === 'modal') closeModal()
          }}
        >
          <div className="dialog">
            <h3 id="mTitle">{editingIndex !== null ? 'Edit Product' : 'Add product'}</h3>
            <div className="grid grid-2">
              <div className="field">
                <label>Title</label>
                <input
                  id="mTitleInput"
                  className="input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Price</label>
                <input
                  id="mPrice"
                  className="input"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
            </div>
            <div className="field mt-16">
              <label>Stock</label>
              <input
                id="mStock"
                className="input"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            </div>
            <div className="field mt-16">
              <label>Image</label>
              <input
                type="file"
                className="input"
                onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
              />
            </div>
            <div className="mt-16" style={{ textAlign: 'right' }}>
              <button id="mCancel" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
              <button id="mSave" className="btn btn-primary" onClick={saveProduct}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

