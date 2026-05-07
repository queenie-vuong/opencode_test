import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.blog.list()
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page-content">
      <span className="label-tag">Insights</span>
      <h1 className="reveal">Blog</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', maxWidth: '600px' }}>
        Deep dives into architecture, research, and engineering behind GLM-5.1 and the broader AI landscape.
      </p>

      <div style={{ marginTop: '3rem' }}>
        {loading ? (
          <div className="grid-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton skeleton-card" style={{ height: '200px' }} />
            ))}
          </div>
        ) : (
          <div className="grid-2">
            {posts.map((post, i) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className={`card-link reveal reveal-delay-${Math.min(i + 1, 6)}`}>
                <article className="card blog-card">
                  <div className="blog-card-meta">
                    <span>{post.read_time}</span>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="tag tag-sm">{tag}</span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}