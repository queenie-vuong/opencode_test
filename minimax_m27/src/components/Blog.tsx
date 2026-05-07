import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.blog.list()
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="tag">// THOUGHTS</span>
            <h2 style={{ marginTop: 16 }}>
              Research <span style={{ color: 'var(--neon-cyan)' }}>& Writing</span>
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton" style={{ height: 120 }} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="tag" style={{ color: 'var(--neon-red)', background: 'var(--neon-red-dim)' }}>ERROR</span>
          <h2 style={{ marginTop: 16, color: 'var(--neon-red)' }}>Failed to load blog posts</h2>
          <p style={{ marginTop: 12 }}>{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="tag">// THOUGHTS</span>
          <h2 style={{ marginTop: 16 }}>
            Research <span style={{ color: 'var(--neon-cyan)' }}>& Writing</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            Technical deep dives, lessons learned, and emerging ideas.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              style={{
                textDecoration: 'none',
                animation: `fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s both`,
              }}
            >
              <div
                className="terminal-card scanline-hover"
                style={{ padding: '28px 32px' }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 24,
                  flexWrap: 'wrap',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--neon-green)',
                    letterSpacing: '0.1em',
                    minWidth: 100,
                    paddingTop: 4,
                  }}>
                    {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    }).replace(/\//g, '.') : 'N/A'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--text-bright)',
                      marginBottom: 8,
                      transition: 'color 0.2s ease',
                    }}>
                      {post.title}
                    </h3>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                    }}>
                      {post.excerpt}
                    </p>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    alignSelf: 'center',
                  }}>
                    →
                  </div>
                </div>
              </div>
            </Link>
          ))}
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