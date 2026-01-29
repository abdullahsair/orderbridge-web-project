import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Blog() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('/data/blog.json')
      .then(r => r.json())
      .then(list => setPosts(list))
      .catch(console.error)
  }, [])

  return (
    <div className="container section">
      <h1>Blog</h1>
      <div id="posts" className="grid grid-3 mt-16">
        {posts.map(p => (
          <Link key={p.id} className="category-card" to={`/blog-article?id=${encodeURIComponent(p.id)}`}>
            <img src={p.image} alt={p.title} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

