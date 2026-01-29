import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { addToCart } from '../utils/cartUtil'

export default function Product() {
  const [searchParams] = useSearchParams()
  const [product, setProduct] = useState(null)
  const [mainImage, setMainImage] = useState('')
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)

  const API_URL = 'http://127.0.0.1:8000/api'

  useEffect(() => {
    const id = searchParams.get('id')
    if (id) {
       fetch(`${API_URL}/products/${id}`)
        .then(r => {
           if (!r.ok) throw new Error('Product not found')
           return r.json()
        })
        .then(p => {
           setProduct(p)
           // Logic to handle single image from DB vs Multiple images expected by UI
           const imgs = p.image ? [p.image] : ['https://via.placeholder.com/600']
           // Add placeholders if needed to keep logic or just use single
           p.images = imgs 
           setMainImage(imgs[0])
        })
        .catch(console.error)
    }
  }, [searchParams])

  const handleAddToCart = () => {
    if (!product) return
    
    // Validate Stock
    if (product.stock < qty) {
      alert(`Sorry, only ${product.stock} items left in stock.`)
      return
    }

    addToCart({
      id: product.id,
      title: product.title,
      price: parseFloat(product.price),
      image: product.image || 'https://via.placeholder.com/150',
      size,
      qty: Math.max(1, parseInt(qty) || 1),
      stock: product.stock // Save stock to cart
    })
    const toast = document.getElementById('toast')
    if (toast) {
      toast.textContent = 'Added to cart'
      toast.classList.add('show')
      setTimeout(() => toast.classList.remove('show'), 2000)
    }
  }

  if (!product) return <div className="container section">Loading...</div>

  return (
    <div className="container section">
      <nav className="breadcrumbs" aria-label="Breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.title}</span>
      </nav>

      <section id="product" className="grid grid-2" aria-live="polite">
        <div>
          <div className="product-gallery">
            <div className="main" style={{ aspectRatio: '4/3', background: 'rgba(255,255,255,.04)', display: 'grid', placeItems: 'center', borderRadius: '16px', overflow: 'hidden' }}>
              <img id="mainImg" src={mainImage} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {/* Logic for multiple images if supported later, currently hiding or showing single */}
             <div className="thumbs" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              {product.images && product.images.length > 1 && product.images.map((src, i) => (
                <button
                  key={i}
                  className="icon-btn"
                  aria-label={`Image ${i + 1}`}
                  onClick={() => setMainImage(src)}
                >
                  <img src={src} alt={`${product.title} thumbnail ${i + 1}`} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h1>{product.title}</h1>
          <div className="rating">{'★'.repeat(Math.round(product.rating || 0))}{'☆'.repeat(5 - Math.round(product.rating || 0))}</div>
          <div className="price">${parseFloat(product.price).toFixed(2)} {product.oldPrice ? <span className="old">${parseFloat(product.oldPrice).toFixed(2)}</span> : ''}</div>
          <p className="mt-16">Premium apparel item suitable for bulk orders.</p>

          <div className="grid grid-2 mt-16">
            <div className="field">
              <label htmlFor="size">Size</label>
              <select id="size" value={size} onChange={(e) => setSize(e.target.value)}>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="qty">Quantity</label>
              <input
                id="qty"
                type="number"
                className="input"
                min="1"
                max={product.stock}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-16">
            <span className="badge">{product.stock > 0 ? `In stock — ${product.stock}` : 'Out of stock'}</span>
          </div>

          <div className="mt-16" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={handleAddToCart}>Add to cart</button>
            <Link to="/quotation" className="btn btn-secondary">Request a quote</Link>
          </div>

          <div className="mt-24">
            <h3>Bulk purchase plans</h3>
            <ul>
              <li>100+ units — 5% off</li>
              <li>300+ units — 10% off</li>
              <li>800+ units — 15% off</li>
            </ul>
            <Link className="link" to="/bulk-plans">See details</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

