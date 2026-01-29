import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useThemeSwitch } from '../hooks/useTheme'
import { useStateContext } from '../contexts/ContextProvider'
import axiosClient from '../axios-client'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const location = useLocation()
  const { toggleTheme } = useThemeSwitch()
  const { user, token, setUser, setToken } = useStateContext()

  const onLogout = (ev) => {
    ev.preventDefault()
    axiosClient.post('/auth/logout')
      .then(() => {
        setUser({})
        setToken(null)
      })
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.has-mega')) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleThemeSwitch = () => {
    const next = toggleTheme()
    const toast = document.getElementById('toast')
    if (toast) {
      toast.textContent = `Theme: ${next}`
      toast.classList.add('show')
      setTimeout(() => toast.classList.remove('show'), 2200)
    }
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className="site-header" role="banner">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="navbar" aria-label="Primary navigation">
        <div className="container">
          <Link to="/" className="brand" aria-label="SAIRIFY ENTERPRISES Home">
            <span className="brand-mark">SE</span>
            <span className="brand-text">SAIRIFY ENTERPRISES</span>
          </Link>
          <button
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          <div id="nav-menu" className={`nav-menu ${menuOpen ? 'open' : ''}`} role="menu">
            <ul className="nav-list">
              <li><Link to="/products" aria-current={isActive('/products') ? 'page' : undefined}>Products</Link></li>
              <li className="has-mega">
                <button
                  className="mega-toggle"
                  aria-expanded={megaOpen}
                  onClick={(e) => {
                    e.stopPropagation()
                    setMegaOpen(!megaOpen)
                  }}
                >
                  Categories
                </button>
                <div
                  className="mega-menu"
                  role="dialog"
                  aria-label="Categories"
                >
                  <div className="mega-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    <div>
                      <h3>Performance</h3>
                      <Link to="/products?cat=Motorbike%20Leather%20Gear" onClick={() => setMegaOpen(false)}>Motorbike Leather Gear</Link>
                      <Link to="/products?cat=Textile%20Gear" onClick={() => setMegaOpen(false)}>Textile Gear</Link>
                      <Link to="/products?cat=MX%20Motocross" onClick={() => setMegaOpen(false)}>MX Motocross</Link>
                      <Link to="/products?cat=Riding%20Shoes" onClick={() => setMegaOpen(false)}>Riding Shoes</Link>
                    </div>
                    <div>
                      <h3>Apparel</h3>
                      <Link to="/products?cat=Street%20%26%20Casual%20Wear" onClick={() => setMegaOpen(false)}>Street & Casual Wear</Link>
                      <Link to="/products?cat=Techwear%20%26%20Outer%20Wear" onClick={() => setMegaOpen(false)}>Techwear & Outer Wear</Link>
                      <Link to="/products?cat=Fitness%20%26%20Gym%20Wear" onClick={() => setMegaOpen(false)}>Fitness & Gym Wear</Link>
                      <Link to="/products?cat=Work%20Wear%20%26%20Uniforms" onClick={() => setMegaOpen(false)}>Work Wear & Uniforms</Link>
                    </div>
                    <div>
                      <h3>Specialty</h3>
                      <Link to="/products?cat=Gloves%20Range" onClick={() => setMegaOpen(false)}>Gloves Range</Link>
                      <Link to="/products?cat=Hunting%20Wear" onClick={() => setMegaOpen(false)}>Hunting Wear</Link>
                      <Link to="/products?cat=Sports%20Wear" onClick={() => setMegaOpen(false)}>Sports Wear</Link>
                      <Link to="/products?cat=Ski%20%26%20Snowboard%20Wear" onClick={() => setMegaOpen(false)}>Ski & Snowboard Wear</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li><Link to="/about" aria-current={isActive('/about') ? 'page' : undefined}>About</Link></li>
              <li><Link to="/blog" aria-current={isActive('/blog') ? 'page' : undefined}>Blog</Link></li>
              <li><Link to="/contact" aria-current={isActive('/contact') ? 'page' : undefined}>Contact</Link></li>
            </ul>
            <div className="nav-cta">
              {token ? (
                <div style={{display:'flex', gap:'10px', alignItems:'center'}}>
                   <span style={{color:'var(--color-text)', fontSize:'14px'}}>Hi, {user.first || 'User'}</span>
                   {user.role === 'vendor' && (
                      <Link className="btn btn-secondary" to="/vendor/dashboard" style={{padding:'8px 14px'}}>Dashboard</Link>
                   )}
                   {user.role === 'admin' && (
                      <Link className="btn btn-secondary" to="/admin/dashboard" style={{padding:'8px 14px'}}>Admin</Link>
                   )}
                   <button onClick={onLogout} className="btn btn-secondary" style={{padding:'8px 14px'}}>Logout</button>
                </div>
              ) : (
                <Link className="btn btn-secondary" to="/login">Sign in</Link>
              )}
              
              <Link className="btn btn-primary" to="/cart" aria-label="View cart" aria-current={isActive('/cart') ? 'page' : undefined}>Cart</Link>
              <button
                id="themeSwitch"
                className="icon-btn"
                aria-label="Switch theme"
                onClick={handleThemeSwitch}
              >
                🌓
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
