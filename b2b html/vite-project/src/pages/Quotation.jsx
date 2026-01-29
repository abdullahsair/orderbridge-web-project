import { useState, useEffect } from 'react'
import axiosClient from "../axios-client";

export default function Quotation() {
  const [formData, setFormData] = useState({
    company: '',
    email: '',
    category: 'Men',
    quantity: 100,
    tier: '100+',
    details: '',
    file: null
  })

  const [quotes, setQuotes] = useState([])

  // const API_URL = 'http://127.0.0.1:8000/api'

  useEffect(() => {
    fetchQuotes()
  }, [])

  const fetchQuotes = () => {
    axiosClient.get('/quotes')
      .then(({data}) => setQuotes(data))
      .catch(console.error)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Use FormData to handle file uploads
    const data = new FormData()
    data.append('company', formData.company)
    data.append('email', formData.email)
    data.append('category', formData.category)
    data.append('quantity', formData.quantity)
    data.append('tier', formData.tier)
    data.append('details', formData.details)
    if (formData.file && formData.file[0]) {
      data.append('file', formData.file[0])
    }

    try {
      await axiosClient.post('/quotes', data, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      
      const toast = document.getElementById('toast')
      if (toast) {
        toast.textContent = 'Request submitted successfully!'
        toast.classList.add('show')
        setTimeout(() => toast.classList.remove('show'), 2000)
      }
      
      // Reset form
      setFormData({
          company: '',
          email: '',
          category: 'Men',
          quantity: 100,
          tier: '100+',
          details: '',
          file: null
      })
      // Reset file input manually
      const fileInput = document.getElementById('file');
      if (fileInput) fileInput.value = '';

      // Refresh list
      fetchQuotes()

    } catch (error) {
      console.error(error)
      alert("Error submitting quote")
    }
  }

  return (
    <div className="container section">
      <h1>Quotation Request</h1>
      <form id="quoteForm" className="mt-16" onSubmit={handleSubmit}>
        <div className="grid grid-2">
          <div className="field">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              className="input"
              required
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
          <div className="field">
             {/* ... rest of your form fields ... */}
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-3 mt-16">
          <div className="field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option>Men</option>
              <option>Women</option>
              <option>Kids</option>
              <option>Unisex</option>
              <option>Accessories</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="quantity">Estimated Qty</label>
            <input
              id="quantity"
              type="number"
              className="input"
              min="50"
              step="10"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
            />
          </div>
          <div className="field">
            <label htmlFor="tier">Target Tier</label>
            <select
              id="tier"
              value={formData.tier}
              onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
            >
              <option>100+</option>
              <option>300+</option>
              <option>800+</option>
            </select>
          </div>
        </div>
        <div className="field mt-16">
          <label htmlFor="details">Details</label>
          <textarea
            id="details"
            rows="5"
            className="input"
            placeholder="Fabric, sizes, colors, branding..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          ></textarea>
        </div>
        <div className="field mt-16">
          <label htmlFor="file">Attachments</label>
          <input
            id="file"
            type="file"
            className="input"
            multiple
            onChange={(e) => setFormData({ ...formData, file: e.target.files })}
          />
        </div>
        <button className="btn btn-primary mt-16" type="submit">Submit request</button>
      </form>

      <div className="mt-32">
        <h2>My Quotations</h2>
        {quotes.length === 0 ? (
          <p className="mt-8">No quotations submitted yet.</p>
        ) : (
          <table className="table mt-16">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Vendor Offer</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map(q => (
                <tr key={q.id}>
                  <td>{new Date(q.created_at).toLocaleDateString()}</td>
                  <td>{q.category}</td>
                  <td>{q.quantity}</td>
                  <td><span className={`badge ${q.status === 'offered' ? 'success' : 'neutral'}`}>{q.status || 'Pending'}</span></td>
                  <td>
                    {q.vendor_offer ? (
                      <strong style={{color:'var(--accent)'}}>${q.vendor_offer}</strong>
                    ) : (
                      <span className="hint">Waiting...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

