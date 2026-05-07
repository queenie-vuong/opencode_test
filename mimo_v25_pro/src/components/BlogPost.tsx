import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogPost | null>(null)

  useEffect(() => {
    if (slug) api.blog.get(slug).then(setPost).catch(() => {})
  }, [slug])

  if (!post) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '70%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 20, width: '40%', marginBottom: 32 }} />
          <div className="skeleton" style={{ height: 20, width: '100%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 20, width: '90%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 20, width: '95%', marginBottom: 12 }} />
        </div>
      </section>
    )
  }

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('## ')) {
        return <h2 key={i}>{line.slice(3)}</h2>
      }
      if (line.startsWith('### ')) {
        return <h3 key={i}>{line.slice(4)}</h3>
      }
      if (line.startsWith('- ')) {
        return <li key={i} style={{ marginLeft: 20, color: 'var(--text-secondary)', marginBottom: 4 }}>{line.slice(2)}</li>
      }
      if (line.startsWith('```')) return null
      if (line.trim() === '') return <br key={i} />
      return <p key={i}>{line}</p>
    })
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner page-content">
        <div className="reveal">
          <Link
            to="/blog"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              textDecoration: 'none',
              marginBottom: 32,
              display: 'inline-block',
            }}
          >
            &larr; Back to Blog
          </Link>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {post.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <h1 style={{ marginBottom: 16 }}>{post.title}</h1>

          <div style={{
            display: 'flex',
            gap: 24,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: 40,
          }}>
            <span>{post.author}</span>
            <span>{post.read_time}</span>
          </div>

          <div className="divider" style={{ marginBottom: 40 }} />

          <div style={{ lineHeight: 1.8 }}>
            {renderContent(post.content)}
          </div>
        </div>
      </div>
    </section>
  )
}
