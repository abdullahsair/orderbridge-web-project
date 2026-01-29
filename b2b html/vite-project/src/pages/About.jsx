import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="section">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>About</span>
        </nav>
        <h1>About us</h1>
        <div className="grid grid-2 mt-16">
          <div>
            <h2>Our mission</h2>
            <p>Empower fashion brands worldwide to source premium apparel at scale with speed, transparency, and craftsmanship.</p>
            <h2 className="mt-16">Our vision</h2>
            <p>A trusted B@B hub where designers and vendors collaborate to bring sustainable fashion to market faster.</p>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop" alt="Fashion studio team" />
          </div>
        </div>

        <section className="section" style={{ paddingTop: '32px' }}>
          <h2>Timeline</h2>
          <div className="cards">
            <article className="feature"><strong>2019</strong><p>Founded with a focus on quality sourcing</p></article>
            <article className="feature"><strong>2021</strong><p>Expanded vendor network across 4 regions</p></article>
            <article className="feature"><strong>2024</strong><p>Launched SAIRIFY B@B platform</p></article>
          </div>
        </section>
      </div>
    </div>
  )
}

