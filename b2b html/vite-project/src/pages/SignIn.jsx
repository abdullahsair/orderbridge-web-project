import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function SignIn() {
  const [role, setRole] = useState('buyer')
  const [formData, setFormData] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const toast = document.getElementById('toast')
    if (toast) {
      toast.textContent = `Signed in as ${role}`
      toast.classList.add('show')
      setTimeout(() => {
        toast.classList.remove('show')
        if (role === 'admin') navigate('/admin-dashboard')
        else if (role === 'vendor') navigate('/vendor-dashboard')
        else navigate('/')
      }, 1000)
    }
  }

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '560px' }}>
        <Link to="/" className="brand">
          <span className="brand-mark">SE</span>
          <span className="brand-text">SAIRIFY ENTERPRISES</span>
        </Link>
        <h1 className="mt-16">Sign in</h1>
        <div className="chips" id="roles" style={{ display: 'flex', gap: '8px', margin: '12px 0' }}>
          <button
            className={`chip ${role === 'buyer' ? 'is-active' : ''}`}
            onClick={() => setRole('buyer')}
          >
            Buyer
          </button>
          <button
            className={`chip ${role === 'vendor' ? 'is-active' : ''}`}
            onClick={() => setRole('vendor')}
          >
            Vendor
          </button>
          <button
            className={`chip ${role === 'admin' ? 'is-active' : ''}`}
            onClick={() => setRole('admin')}
          >
            Admin
          </button>
        </div>
        <form id="form" className="mt-8" onSubmit={handleSubmit} noValidate>
          <div className="field">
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
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <button className="btn btn-primary mt-16" type="submit">Sign in</button>
          <p className="hint mt-8">Backend: POST /api/auth/signin</p>
        </form>
        <div className="mt-16" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary">Continue with Google</button>
          <button className="btn btn-secondary">Continue with Facebook</button>
        </div>
        <p className="mt-16">No account? <Link to="/signup">Create one</Link></p>
      </div>
    </div>
  )
}

