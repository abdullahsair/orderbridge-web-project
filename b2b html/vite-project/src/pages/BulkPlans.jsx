import { Link } from 'react-router-dom'

export default function BulkPlans() {
  return (
    <div className="container section">
      <h1>Bulk Purchase Plans</h1>
      <div className="grid grid-3 mt-16">
        <article className="feature">
          <h3>100+ units</h3>
          <p>5% discount</p>
          <Link to="/quotation" className="btn btn-secondary">Request quote</Link>
        </article>
        <article className="feature">
          <h3>300+ units</h3>
          <p>10% discount</p>
          <Link to="/quotation" className="btn btn-secondary">Request quote</Link>
        </article>
        <article className="feature">
          <h3>800+ units</h3>
          <p>15% discount</p>
          <Link to="/quotation" className="btn btn-secondary">Request quote</Link>
        </article>
      </div>
    </div>
  )
}

