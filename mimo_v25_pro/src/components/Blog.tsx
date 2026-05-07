import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    api.blog.list().then(setPosts).catch(() => {})
  }, [])

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <span className="tag">Blog</span>
          <h1 style={{ marginTop: 16, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Writings &amp; <span style={{ color: 'var(--accent)' }}>Research</span>
          </h1>
          <p style={{ fontSize: '1.05rem', marginTop: 12, maxWidth: 560 }}>
            Deep dives into architecture, systems design, and the science behind efficient AI.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className={`reveal reveal-delay-${(i % 4) + 1}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 24,
                padding: '32px 0',
                borderBottom: '2px solid var(--border)',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderBottomColor = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderBottomColor = 'var(--border)'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 12,
                    flexWrap: 'wrap',
                  }}>
                    {post.tags.map((tag) => (
                      <span key={tag} className="tag tag-sm">{tag}</span>
                    ))}
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
                    fontWeight: 700,
                    color: 'var(--text-accent)',
                    marginBottom: 8,
                    letterSpacing: '-0.02em',
                  }}>
                    {post.title}
                  </h3>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    maxWidth: 600,
                  }}>
                    {post.excerpt}
                  </p>
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  paddingTop: 4,
                }}>
                  {post.read_time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
