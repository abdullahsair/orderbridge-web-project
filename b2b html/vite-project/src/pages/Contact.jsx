import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const toast = document.getElementById('toast')
    if (toast) {
      toast.textContent = 'Thanks! We will respond shortly.'
      toast.classList.add('show')
      setTimeout(() => toast.classList.remove('show'), 2000)
    }
  }

  return (
    <div className="container section">
      <h1>Contact us</h1>
      <div className="grid grid-2 mt-16">
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              className="input"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="field mt-16">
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
          <div className="field mt-16">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="6"
              className="input"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
          </div>
          <button className="btn btn-primary mt-16" type="submit">Send</button>
        </form>
        <div>
          <div style={{ height: '280px', border: '1px solid rgba(255,255,255,.08)', borderRadius: '12px', display: 'grid', placeItems: 'center' }}>
            Google Maps placeholder
          </div>
          <div className="mt-16">
            <a className="btn btn-whatsapp" href="https://wa.me/1234567890" target="_blank" rel="noopener">Open WhatsApp chat</a>
          </div>
        </div>
      </div>
    </div>
  )
}

