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
          <span className="tag">JOURNAL</span>
          <h2 style={{ marginTop: 16 }}>
            Spectral <span style={{ color: 'var(--electric)' }}>Log</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            Insights, architecture deep-dives, and technical narratives.
          </p>
        </div>

        {loading ? (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 160 }} />
            ))}
          </div>
        ) : (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="glass"
                  style={{
                    padding: '28px 32px',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--electric)'
                    e.currentTarget.style.transform = 'translateX(6px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.3rem',
                        fontWeight: 600,
                        color: 'var(--text-accent)',
                        marginBottom: 6,
                      }}>
                        {post.title}
                      </h3>
                      <p style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        maxWidth: 520,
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
                          <span key={t} className="tag tag-sm" style={{ color: 'var(--electric)', background: 'var(--electric-dim)', borderColor: 'rgba(59,130,246,0.12)' }}>{t}</span>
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
