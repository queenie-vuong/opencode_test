import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.blog.list()
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <span className="section-label reveal">Journal</span>
          <h2 className="section-title reveal">Latest Writing</h2>
          <div className="blog-list">
            {[1, 2, 3].map(i => (
              <div key={i} className="card blog-card-skeleton skeleton">
                <div style={{ height: '20px', width: '120px', marginBottom: '1rem' }} />
                <div style={{ height: '28px', width: '70%', marginBottom: '0.75rem' }} />
                <div style={{ height: '16px', width: '90%' }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <span className="section-label reveal">Journal</span>
        <h2 className="section-title reveal">Latest Writing</h2>
        <div className="blog-list">
          {posts.map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="card blog-item reveal">
              <div className="blog-item-meta">
                <time>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                <span>{post.read_time}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-item-tags">
                {post.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
