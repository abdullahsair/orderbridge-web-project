import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const heroIntervalRef = useRef(null)
  const testimonialIntervalRef = useRef(null)

  useEffect(() => {
    // Hero carousel
    heroIntervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3)
    }, 5000)

    // Testimonials carousel
    testimonialIntervalRef.current = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % 3)
    }, 4000)

    // Featured products
    fetch('/data/products.json')
      .then(r => r.json())
      .then(items => {
        setFeaturedProducts(items.slice(0, 8))
      })
      .catch(console.error)

    return () => {
      if (heroIntervalRef.current) clearInterval(heroIntervalRef.current)
      if (testimonialIntervalRef.current) clearInterval(testimonialIntervalRef.current)
    }
  }, [])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    if (heroIntervalRef.current) clearInterval(heroIntervalRef.current)
    heroIntervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3)
    }, 5000)
  }

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % 3)
  }

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + 3) % 3)
  }

  return (
    <>
      <section className="hero-carousel" aria-label="Hero">
        <div className="slides">
          <figure className={`hero-slide ${currentSlide === 0 ? 'active' : ''}`}>
            <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1920&auto=format&fit=crop" alt="Modern garment factory floor" loading="eager" />
            <figcaption className="overlay">
              <div className="content">
                <h1 className="fade-up">Export-Grade Apparel Manufacturing</h1>
                <p className="fade-up delay-1">From concept to global delivery — crafted in Sialkot with precision.</p>
                <div className="actions fade-up delay-2">
                  <a className="btn btn-primary" href="#workflow">Start Your Project</a>
                  <a className="btn btn-secondary" href="#factory-services">Explore Factory</a>
                </div>
              </div>
            </figcaption>
          </figure>
          <figure className={`hero-slide ${currentSlide === 1 ? 'active' : ''}`}>
            <img src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1920&auto=format&fit=crop" alt="Tailor measuring pattern fabric" loading="lazy" />
            <figcaption className="overlay">
              <div className="content">
                <h1 className="fade-up">Private Label Clothing Production</h1>
                <p className="fade-up delay-1">OEM manufacturing solutions for sportswear, streetwear, and activewear brands.</p>
                <div className="actions fade-up delay-2">
                  <a className="btn btn-secondary" href="#factory-services">Explore Factory</a>
                </div>
              </div>
            </figcaption>
          </figure>
          <figure className={`hero-slide ${currentSlide === 2 ? 'active' : ''}`}>
            <img src="https://images.unsplash.com/photo-1582738412302-5c40b834f3f7?q=80&w=1920&auto=format&fit=crop" alt="Worker stitching with embroidery machine" loading="lazy" />
            <figcaption className="overlay">
              <div className="content">
                <h1 className="fade-up">Quality, Speed, and Innovation</h1>
                <p className="fade-up delay-1">Trusted by global brands for premium finishing, sampling, and export reliability.</p>
                <div className="actions fade-up delay-2">
                  <a className="btn btn-primary" href="#workflow">Start Your Project</a>
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
        <button className="nav prev" aria-label="Previous slide" onClick={prevSlide}>‹</button>
        <button className="nav next" aria-label="Next slide" onClick={nextSlide}>›</button>
        <div className="dots" role="tablist" aria-label="Hero slides">
          {[0, 1, 2].map(i => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={currentSlide === i ? 'active' : ''}
              onClick={() => goToSlide(i)}
            ></button>
          ))}
        </div>
      </section>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>B@B Clothing Platform for Modern Brands</h1>
            <p>Source premium apparel at scale. Bulk purchase, custom quotations, and vendor dashboards — all in one elegant experience.</p>
            <div className="actions">
              <Link to="/products" className="btn btn-primary">Explore Products</Link>
              <Link to="/quotation" className="btn btn-ghost">Request a Quote</Link>
            </div>
            <div className="hero-badges">
              <span className="badge">MOQ friendly</span>
              <span className="badge">Net 30 available</span>
              <span className="badge">Global shipping</span>
            </div>
          </div>
          <div className="hero-media">
            <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop" alt="Fashion models showcasing apparel" loading="eager" />
          </div>
        </div>
      </section>

      <section id="factory-intro" className="section" aria-labelledby="factoryIntro">
        <div className="container">
          <div className="reveal">
            <h2 id="factoryIntro">Trusted Apparel Manufacturing in Sialkot</h2>
            <p>Sialkot Sample Masters is a specialized garment manufacturing & sampling facility located in Sialkot, Pakistan. We support global startup brands and private-label clothing companies with full-cycle production — from pattern development to stitching, sublimation, embroidery, branding & export packaging.<br />Our factory combines skilled workers, industry-standard machinery, and strict QC protocols to deliver premium export apparel at competitive pricing.</p>
            <a href="#factory-services" className="btn btn-primary">Explore Factory Services</a>
          </div>
          <div className="grid grid-2 mt-24">
            <div className="reveal">
              <ul className="list-premium">
                <li>Pattern masters & CAD grading</li>
                <li>Rapid sample development</li>
                <li>Streetwear, sportswear & gymwear specialists</li>
                <li>In-house embroidery & sublimation</li>
                <li>Packaging, branding & barcodes</li>
                <li>DHL / FedEx / sea freight shipping support</li>
              </ul>
            </div>
            <div className="reveal">
              <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop" alt="Factory production floor placeholder" />
            </div>
          </div>
        </div>
      </section>

      <section id="factory-services" className="section" aria-labelledby="servicesHead">
        <div className="container">
          <h2 id="servicesHead">End-to-End Garment Manufacturing Services</h2>
          <div className="services-grid grid grid-3 mt-16">
            <article className="service-card reveal"><div className="icon">🏷️</div><h3>Private-Label Production</h3><p>Full-cycle OEM apparel production from pattern to export.</p></article>
            <article className="service-card reveal"><div className="icon">📐</div><h3>Pattern Making & CAD</h3><p>Expert pattern masters & digital grading.</p></article>
            <article className="service-card reveal"><div className="icon">🧪</div><h3>Sampling Unit</h3><p>Prototype development for brands.</p></article>
            <article className="service-card reveal"><div className="icon">🧶</div><h3>Hosiery / Knitwear</h3><p>Leggings, jerseys, rib knits, socks.</p></article>
            <article className="service-card reveal"><div className="icon">🎨</div><h3>Sublimation Printing</h3><p>AOP sportswear / rashguards / jerseys.</p></article>
            <article className="service-card reveal"><div className="icon">🧵</div><h3>Embroidery Unit</h3><p>Logos, badges, full-panel embroidery.</p></article>
            <article className="service-card reveal"><div className="icon">🧿</div><h3>Branding & Packaging</h3><p>Tags, labels, custom bags & barcodes.</p></article>
          </div>
        </div>
      </section>

      <section id="workflow" className="section muted" aria-labelledby="workflowHead">
        <div className="container">
          <h2 id="workflowHead">Our Production Workflow</h2>
          <ol className="steps reveal">
            <li><span>🧩</span>Concept / Tech Pack</li>
            <li><span>📐</span>Pattern Development</li>
            <li><span>🧵</span>Fabric & Trims Sourcing</li>
            <li><span>🧪</span>Sample Production</li>
            <li><span>🧶</span>Sublimation / Embroidery / Stitching</li>
            <li><span>✅</span>QC + Pressing + Packaging</li>
            <li><span>🌍</span>Export & Delivery Worldwide</li>
          </ol>
          <div className="center mt-16"><Link className="btn btn-primary" to="/quotation">Start Your Project</Link></div>
        </div>
      </section>

      <section id="products" className="section" aria-labelledby="prodHead">
        <div className="container">
          <h2 id="prodHead">Products We Manufacture</h2>
          <p>We specialize in premium sportswear, gymwear, streetwear, knitwear, and private-label apparel manufacturing.</p>
          <div className="grid grid-4 mt-16 product-tags reveal">
            <span className="badge">Sportswear</span>
            <span className="badge">Gymwear</span>
            <span className="badge">Compression</span>
            <span className="badge">Rashguards</span>
            <span className="badge">Hoodies</span>
            <span className="badge">Joggers</span>
            <span className="badge">Tracksuits</span>
            <span className="badge">Hosiery</span>
            <span className="badge">Polo Shirts</span>
            <span className="badge">Cotton T-Shirts</span>
            <span className="badge">Teamwear</span>
            <span className="badge">Activewear</span>
          </div>
        </div>
      </section>

      <section id="why-sialkot" className="section muted" style={{ position: 'relative', overflow: 'hidden' }} aria-labelledby="whyHead">
        <div className="container">
          <h2 id="whyHead">Why Sialkot?</h2>
          <p>Sialkot is Pakistan's global apparel manufacturing hub — known for quality craftsmanship, reliable production systems, and worldwide export history. We combine Sialkot's manufacturing ecosystem with modern technology and quality standards to support brand owners worldwide.</p>
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat", filter: 'blur(30px) opacity(.12)' }}></div>
      </section>

      <section id="testimonials" className="section" aria-labelledby="trustHead">
        <div className="container">
          <h2 id="trustHead">Trusted by Global Clothing Brands</h2>
          <div className="carousel reveal" role="region" aria-roledescription="carousel">
            <div className="slides">
              <article className={`slide ${currentTestimonial === 0 ? 'active' : ''}`}>
                <div className="card">
                  <img src="https://images.unsplash.com/photo-1589927986089-35812388d1ab?q=80&w=1200&auto=format&fit=crop" alt="Client testimonial screenshot (WhatsApp)" />
                  <div className="card-body">
                    <strong>Brand Owner, UK</strong>
                    <p>"Professional team — quick samples and consistent production quality."</p>
                  </div>
                </div>
              </article>
              <article className={`slide ${currentTestimonial === 1 ? 'active' : ''}`}>
                <div className="card">
                  <img src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop" alt="Client with product" />
                  <div className="card-body">
                    <strong>Startup Founder, USA</strong>
                    <p>"They handled patterns, branding and export — end-to-end."</p>
                  </div>
                </div>
              </article>
              <article className={`slide ${currentTestimonial === 2 ? 'active' : ''}`}>
                <div className="card">
                  <img src="https://images.unsplash.com/photo-1515387784663-e2cec5f34b20?q=80&w=1200&auto=format&fit=crop" alt="Brand feedback placeholder" />
                  <div className="card-body">
                    <strong>Brand Feedback</strong>
                    <p>"Responsive, reliable, and solid QC before shipment."</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-categories">
        <div className="container">
          <div className="section-head">
            <h2 id="featured-categories">Featured Categories</h2>
            <Link to="/products" className="link">View all</Link>
          </div>
          <div className="grid grid-3">
            <Link className="category-card" to="/products?cat=Motorbike%20Leather%20Gear">
              <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop" alt="Motorbike Leather Gear" />
              <div className="card-body">
                <h3>Motorbike Leather Gear</h3>
                <p>Jackets, suits, protection</p>
              </div>
            </Link>
            <Link className="category-card" to="/products?cat=Techwear%20%26%20Outer%20Wear">
              <img src="https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=800&auto=format&fit=crop" alt="Techwear & Outer Wear" />
              <div className="card-body">
                <h3>Techwear & Outer Wear</h3>
                <p>Performance layers & shells</p>
              </div>
            </Link>
            <Link className="category-card" to="/products?cat=Fitness%20%26%20Gym%20Wear">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop" alt="Fitness & Gym Wear" />
              <div className="card-body">
                <h3>Fitness & Gym Wear</h3>
                <p>Tees, joggers, training</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-collection">
        <div className="container">
          <div className="section-head">
            <h2 id="featured-collection">Featured Collection</h2>
            <div className="filters-inline">
              <button className="chip is-active">All</button>
              <button className="chip">Men</button>
              <button className="chip">Women</button>
              <button className="chip">Kids</button>
            </div>
          </div>
          <div id="featuredGrid" className="grid grid-4 product-grid" aria-live="polite">
            {featuredProducts.map(p => (
              <article key={p.id} className="product-card" aria-label={p.title}>
                <div className="image"><img src={p.images[0]} alt={p.title} loading="lazy" /></div>
                <div className="body">
                  <div className="title">{p.title}</div>
                  <div className="rating">{'★'.repeat(Math.round(p.rating))}{'☆'.repeat(5 - Math.round(p.rating))}</div>
                  <div className="price">${p.price.toFixed(2)} {p.oldPrice ? <span className="old">${p.oldPrice.toFixed(2)}</span> : ''}</div>
                  <Link to={`/product?id=${p.id}`} className="btn btn-secondary">View</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="center mt-24">
            <Link to="/products" className="btn btn-secondary">Browse catalog</Link>
          </div>
        </div>
      </section>

      <section className="section muted" aria-labelledby="why-us">
        <div className="container">
          <div className="section-head">
            <h2 id="why-us">Why choose us</h2>
          </div>
          <div className="grid grid-3">
            <div className="feature">
              <div className="feature-icon">💎</div>
              <h3>Premium quality</h3>
              <p>Factory-grade fabrics and finish, vetted by our quality team.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Fast turnaround</h3>
              <p>Quick lead times and reliable logistics across regions.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🤝</div>
              <h3>Trusted vendors</h3>
              <p>Curated partners with transparent pricing and MOQs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team">
        <div className="container">
          <div className="section-head">
            <h2 id="team">Meet the team</h2>
          </div>
          <div className="grid grid-4 cards">
            <article className="team-card">
              <img src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=600&auto=format&fit=crop" alt="Photo of team member" />
              <div className="card-body">
                <h3>Arif Khan</h3>
                <p>Founder & CEO</p>
              </div>
            </article>
            <article className="team-card">
              <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=600&auto=format&fit=crop" alt="Photo of team member" />
              <div className="card-body">
                <h3>Saira Malik</h3>
                <p>Head of Operations</p>
              </div>
            </article>
            <article className="team-card">
              <img src="https://images.unsplash.com/photo-1542326237-94b1c5a538d8?q=80&w=600&auto=format&fit=crop" alt="Photo of team member" />
              <div className="card-body">
                <h3>Usman Raza</h3>
                <p>Product Lead</p>
              </div>
            </article>
            <article className="team-card">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" alt="Photo of team member" />
              <div className="card-body">
                <h3>Alina Zaidi</h3>
                <p>Design Director</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faqs">
        <div className="container">
          <div className="section-head">
            <h2 id="faqs">FAQs</h2>
          </div>
          <details className="faq"><summary>Do you support custom branding?</summary><p>Yes, submit a quotation with your brand guidelines and target quantities.</p></details>
          <details className="faq"><summary>What are typical MOQs?</summary><p>Depends on product; many start at 50-100 units. Check product detail pages.</p></details>
          <details className="faq"><summary>Which regions do you ship to?</summary><p>Worldwide shipping with regional partners. Lead times shown at checkout.</p></details>
        </div>
      </section>
    </>
  )
}

