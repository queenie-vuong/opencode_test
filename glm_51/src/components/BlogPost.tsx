import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!slug) return
    api.blog.get(slug)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="page-content narrow">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text short" />
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="page-content narrow">
<Link to="/blog" className="back-link">Blog</Link>
        <p style={{ color: 'var(--c-accent)' }}>{error || 'Post not found'}</p>
      </div>
    )
  }

  return (
    <div className="page-content narrow">
      <Link to="/blog" className="back-link">Blog</Link>

      <span className="label-tag">{post.read_time}</span>
      <h1 className="reveal">{post.title}</h1>

      <div className="blog-post-meta reveal reveal-delay-1">
        <span>By {post.author}</span>
        <span>{new Date(post.created_at).toLocaleDateString()}</span>
      </div>

      <div className="reveal reveal-delay-2" style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {post.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      <div className="section-divider" />

      <div className="blog-post-body reveal reveal-delay-3">
        {post.content.split('\n').map((line, i) => {
          if (!line.trim()) return null
          if (line.startsWith('## ')) return <h2 key={i}>{line.replace('## ', '')}</h2>
          if (line.startsWith('### ')) return <h3 key={i}>{line.replace('### ', '')}</h3>
          if (line.startsWith('```')) return null
          if (line.startsWith('- ')) return <li key={i}>{line.replace('- ', '')}</li>
          if (line.startsWith('**') && line.endsWith('**')) return <p key={i}><strong>{line.replace(/\*\*/g, '')}</strong></p>
          return <p key={i}>{line}</p>
        })}
      </div>
    </div>
  )
}