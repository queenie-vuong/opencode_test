import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setError('No slug provided')
      setLoading(false)
      return
    }
    api.blog.get(slug)
      .then((data) => {
        setPost(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner"><div className="skeleton" style={{ height: 400 }} /></div>
      </section>
    )
  }

  if (error || !post) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="mono-caption" style={{ color: 'var(--neon-red)' }}>// 404_NOT_FOUND</span>
          <h2 style={{ marginTop: 16 }}>Post not found</h2>
          <Link to="/blog" className="btn-outline" style={{ marginTop: 32 }}>← all_posts</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner" style={{ maxWidth: 800 }}>
        <div>
          <Link to="/blog" style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--neon-cyan)',
            textDecoration: 'none',
            letterSpacing: '0.06em',
            animation: 'fadeSlideIn 0.4s ease both',
          }}>
            ← all_posts
          </Link>
        </div>

        <div style={{ marginTop: 32, animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--neon-green)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            }) : 'N/A'}
          </div>

          <h1 style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: 'var(--text-bright)',
            marginBottom: 20,
            lineHeight: 1.15,
          }}>
            {post.title}
          </h1>

          <p style={{
            fontSize: '1rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            marginBottom: 40,
            borderLeft: '2px solid var(--neon-cyan)',
            paddingLeft: 20,
          }}>
            {post.excerpt}
          </p>

          <hr className="divider" style={{ marginBottom: 40 }} />

          <div className="page-content">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '0.95rem' }}>
              {post.content}
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}