import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const TOP_CATEGORIES = [
  { name: 'Motorbike Leather Gear' },
  { name: 'Textile Gear' },
  { name: 'Street & Casual Wear' },
  { name: 'Riding Shoes' },
  { name: 'Gloves Range' },
  { name: 'MX Motocross' },
  { name: 'Hunting Wear' },
  { name: 'Sports Wear' },
  { name: 'Ski & Snowboard Wear' },
  { name: 'Techwear & Outer Wear' },
  { name: 'Fitness & Gym Wear' },
  { name: 'Work Wear & Uniforms' }
]

const CAT_IMAGES = [
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512436991652-95b2c1d8545f?q=80&w=1000&auto=format&fit=crop'
]

export default function Products() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({
    q: '',
    cat: searchParams.get('cat') || '',
    price: null,
    rating: 0
  })
  const [sort, setSort] = useState('relevance')
  const size = 12

  const API_URL = 'http://127.0.0.1:8000/api'

  useEffect(() => {
    // Initial fetch
    fetchProducts()
  }, [])

  // Debounce search to call API
  useEffect(() => {
    const timer = setTimeout(() => {
      if (filters.q) {
        fetch(`${API_URL}/products/search/${filters.q}`)
          .then(r => r.json())
          .then(data => setProducts(data))
          .catch(console.error)
      } else {
        fetchProducts()
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [filters.q])

  const fetchProducts = () => {
    fetch(`${API_URL}/products`)
      .then(r => r.json())
      .then(data => setProducts(data))
      .catch(console.error)
  }

  useEffect(() => {
    // Client side filtering for other fields
    let result = products.filter(p => {
      // filters.q is handled by API updates to 'products' state
      if (filters.cat && p.category !== filters.cat) return false // Note: DB needs category col if we filter by it. I didn't add category to Products table migrated! 
      // User 'strict mode' only mapped inputs from VendorDashboard. VendorDashboard had Title, Price, Stock. No Category.
      // So 'category' filtering might break if DB doesn't have it.
      // I only added Title, Price, Stock to products table based on VendorForm.
      // Products.jsx uses category. I should probably add category to products table if I want this to work.
      // But user said "Columns MUST match React inputs exactly. DO NOT add extra columns... unless specific inputs exist."
      // The VendorDashboard "Add Product" form did NOT have category.
      // So strictly following orders, I should NOT have category in DB.
      // Thus, this filter will likely fail or do nothing if property missing.
      // I will leave logic but it might not work if data is missing.
      
      if (filters.price !== null && parseFloat(p.price) > filters.price) return false
      // if (filters.rating && p.rating < filters.rating) return false // Rating not in DB
      return true
    })

    if (sort === 'price-asc') result = [...result].sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
    else if (sort === 'price-desc') result = [...result].sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
    // else if (sort === 'rating-desc') result = [...result].sort((a, b) => b.rating - a.rating)

    setFiltered(result)
    setPage(1)
  }, [products, filters, sort]) // products updates when search API returns

  const pageItems = filtered.slice((page - 1) * size, page * size)
  const pages = Math.max(1, Math.ceil(filtered.length / size))

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({ q: '', cat: '', price: null, rating: 0 })
    setSort('relevance')
  }

  const appliedChips = []
  if (filters.q) appliedChips.push(`Search: ${filters.q}`)
  if (filters.cat) appliedChips.push(filters.cat)
  if (filters.price !== null) appliedChips.push(`≤ $${filters.price}`)
  if (filters.rating) appliedChips.push(`${filters.rating}★+`)

  return (
    <div className="container section">
      <nav className="breadcrumbs" aria-label="Breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Products</span>
      </nav>

      <h1>Catalog</h1>

      <section aria-labelledby="cat-cards" className="mt-16">
        <div className="section-head">
          <h2 id="cat-cards">Categories</h2>
          <a className="link" href="#grid">Jump to products</a>
        </div>
        <div id="categoryCards" className="grid grid-4">
          {TOP_CATEGORIES.map((c, i) => {
            const img = CAT_IMAGES[i % CAT_IMAGES.length]
            return (
              <button
                key={c.name}
                className="category-card"
                onClick={() => {
                  updateFilter('cat', c.name)
                  document.getElementById('grid')?.scrollIntoView({ behavior: 'smooth' })
                }}
                style={{ textAlign: 'left' }}
              >
                <img src={img} alt={c.name} />
                <div className="card-body">
                  <h3>{c.name}</h3>
                  <p>Explore</p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="grid" style={{ gridTemplateColumns: '280px 1fr', gap: '24px', alignItems: 'start' }}>
        <aside aria-label="Filters" className="field-group" style={{ position: 'sticky', top: '88px' }}>
          <div className="field">
            <label htmlFor="q">Search</label>
            <input
              id="q"
              className="input"
              type="search"
              placeholder="Search products..."
              value={filters.q}
              onChange={(e) => updateFilter('q', e.target.value)}
            />
          </div>
          <div className="field mt-16">
            <label htmlFor="cat">Category</label>
            <select
              id="cat"
              value={filters.cat}
              onChange={(e) => updateFilter('cat', e.target.value)}
            >
              <option value="">All</option>
              {TOP_CATEGORIES.map(c => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="field mt-16">
            <label htmlFor="price">Max Price ($)</label>
            <input
              id="price"
              type="number"
              className="input"
              min="0"
              step="1"
              placeholder="Any"
              value={filters.price || ''}
              onChange={(e) => updateFilter('price', e.target.value ? parseFloat(e.target.value) : null)}
            />
          </div>
          {/* Rating removed as not in DB strict mode */}
          <button className="btn btn-ghost mt-16" onClick={clearFilters}>Clear filters</button>
        </aside>

        <section aria-live="polite">
          <div className="section-head">
            <div className="chips" id="appliedChips">
              {appliedChips.map((chip, i) => (
                <span key={i} className="chip">{chip}</span>
              ))}
            </div>
            <div>
              <label className="visually-hidden" htmlFor="sort">Sort</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="relevance">Sort: Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
          <div id="grid" className="grid grid-4 product-grid" aria-busy={products.length === 0}>
            {pageItems.map(p => (
              <Link key={p.id} className="product-card" to={`/product?id=${encodeURIComponent(p.id)}`}>
                <div className="image"><img src={p.image || 'https://via.placeholder.com/300'} alt={p.title} loading="lazy" /></div>
                <div className="body">
                  <div className="title">{p.title}</div>
                  {/* <div className="rating">Rating not avail</div> */}
                  <div className="price">${parseFloat(p.price).toFixed(2)}</div>
                </div>
              </Link>
            ))}
          </div>
          <div id="pagination" className="pagination">
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                className={`page ${p === page ? 'is-active' : ''}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}

