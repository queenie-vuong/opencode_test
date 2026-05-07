import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [, setError] = useState<string | null>(null)

  useEffect(() => {
    api.blog.list()
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="ornament"><span>◆</span></div>
          <h2 style={{ marginTop: 8 }}>
            The <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Chronicle</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            Treatises, deep readings, and scholarly reflections.
          </p>
        </div>

        {loading ? (
          <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 160 }} />
            ))}
          </div>
        ) : (
          <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="surface"
                  style={{
                    padding: '28px 32px',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderLeftColor = 'var(--burgundy)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderLeftColor = 'var(--gold)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        color: 'var(--text-accent)',
                        marginBottom: 8,
                      }}>
                        {post.title}
                      </h3>
                      <p style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.65,
                        maxWidth: 480,
                      }}>
                        {post.excerpt}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: 8,
                      minWidth: 100,
                    }}>
                      <div className="mono-caption">{post.read_time}</div>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        {post.tags.slice(0, 2).map((t) => (
                          <span key={t} className="tag tag-sm" style={{ color: 'var(--burgundy)', background: 'var(--burgundy-dim)', borderColor: 'rgba(124,45,65,0.12)' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
