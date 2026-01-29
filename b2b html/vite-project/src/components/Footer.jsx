import { Link } from 'react-router-dom'
import { useEffect } from 'react'

export default function Footer() {
  useEffect(() => {
    const yearEl = document.getElementById('year')
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear()
    }
  }, [])

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-grid">
        <div>
          <div className="brand-inline">
            <span className="brand-mark">SE</span>
            <span className="brand-text">SAIRIFY ENTERPRISES</span>
          </div>
          <p className="mt-8">Premium B@B apparel sourcing and vendor platform.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="LinkedIn">🔗</a>
            <a href="#" aria-label="Twitter/X">✖️</a>
          </div>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Platform</h3>
          <Link to="/vendor-dashboard">Vendor Dashboard</Link>
          <Link to="/admin-dashboard">Admin Dashboard</Link>
          <Link to="/orders">Order Tracking</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link to="/quotation">Quotation Request</Link>
          <Link to="/bulk-plans">Bulk Purchase Plans</Link>
          <Link to="/signin">Sign in</Link>
        </div>
      </div>
      <div className="container footer-bar">
        <small>© <span id="year"></span> SAIRIFY ENTERPRISES. All rights reserved.</small>
        <a className="btn btn-whatsapp" href="https://wa.me/1234567890" target="_blank" rel="noopener" aria-label="WhatsApp chat">WhatsApp</a>
      </div>
    </footer>
  )
}

