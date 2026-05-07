import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
    if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
    if (line.startsWith('- ')) return <li key={i}>{line.slice(2)}</li>
    if (line.startsWith('```')) return null
    if (line.trim() === '') return <br key={i} />
    return <p key={i}>{line}</p>
  })
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    api.blog.get(slug)
      .then(setPost)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="container section"><div className="skeleton" style={{ height: '400px' }} /></div>
  if (!post) return <div className="container section"><h2>Post not found</h2></div>

  return (
    <section className="section">
      <div className="container blog-post-detail">
        <Link to="/blog" className="back-link reveal">← Back to Journal</Link>
        <article className="blog-post-content reveal">
          <div className="blog-post-header">
            <span className="section-label">{post.tags.join(' / ')}</span>
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-post-meta">
              <span>By {post.author}</span>
              <time>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
              <span>{post.read_time}</span>
            </div>
          </div>
          <div className="card blog-post-body">
            {renderContent(post.content)}
          </div>
        </article>
      </div>
    </section>
  )
}
