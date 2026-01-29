import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function BlogArticle() {
  const [searchParams] = useSearchParams()
  const [article, setArticle] = useState(null)

  useEffect(() => {
    const id = searchParams.get('id')
    fetch('/data/blog.json')
      .then(r => r.json())
      .then(list => {
        const p = list.find(x => x.id === id) || list[0]
        setArticle(p)
      })
      .catch(console.error)
  }, [searchParams])

  if (!article) return <div className="container section">Loading...</div>

  return (
    <div className="container section">
      <article id="article">
        <h1 id="title">{article.title}</h1>
        <p id="meta" className="hint">{article.author} — {article.date}</p>
        <img id="image" src={article.image} alt={article.title} className="mt-16" />
        <div id="content" className="mt-16" dangerouslySetInnerHTML={{ __html: article.content }}></div>
      </article>
    </div>
  )
}

