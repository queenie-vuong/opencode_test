import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { BlogPost } from '../types'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    api.blog.get(slug)
      .then(setPost)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '70%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 20, width: '40%', marginBottom: 8 }} />
          <div className="skeleton" style={{ height: 20, width: '30%', marginBottom: 32 }} />
          <div className="skeleton" style={{ height: 400 }} />
        </div>
      </section>
    )
  }

  if (!post) {
    return (
      <section className="section" style={{ paddingTop: 140, textAlign: 'center' }}>
        <h2>Entry not found</h2>
        <Link to="/blog" className="btn-outline" style={{ marginTop: 24 }}>
          ← Return to the Chronicle
        </Link>
      </section>
    )
  }

  const renderContent = (markdown: string) => {
    const lines = markdown.split('\n')
    const elements: React.ReactNode[] = []
    let inCodeBlock = false
    let codeLines: string[] = []

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const trimmed = line.trim()

      if (trimmed.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${i}`}>
              <code>{codeLines.join('\n')}</code>
            </pre>
          )
          codeLines = []
          inCodeBlock = false
        } else {
          inCodeBlock = true
        }
        continue
      }

      if (inCodeBlock) {
        codeLines.push(line)
        continue
      }

      if (trimmed.startsWith('## ')) {
        elements.push(<h2 key={i}>{trimmed.replace('## ', '')}</h2>)
      } else if (trimmed.startsWith('### ')) {
        elements.push(<h3 key={i}>{trimmed.replace('### ', '')}</h3>)
      } else if (trimmed.startsWith('**') && trimmed.includes('**')) {
        const parts = trimmed.split('**').filter(Boolean)
        elements.push(<p key={i}><strong>{parts[0]}</strong>{parts[1] || ''}</p>)
      } else if (/^\d+\./.test(trimmed)) {
        elements.push(<p key={i} style={{ paddingLeft: 24 }}>{line}</p>)
      } else if (trimmed.startsWith('- ')) {
        elements.push(<p key={i} style={{ paddingLeft: 24 }}>— {trimmed.replace('- ', '')}</p>)
      } else if (trimmed === '') {
        elements.push(<br key={i} />)
      } else {
        elements.push(<p key={i}>{line}</p>)
      }
    }

    return elements
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner page-content reveal">
        <Link
          to="/blog"
          className="mono-caption"
          style={{ display: 'inline-block', marginBottom: 24, color: 'var(--gold)', textDecoration: 'none' }}
        >
          ← All Entries
        </Link>

        <h1>{post.title}</h1>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 32,
          marginTop: 12,
          flexWrap: 'wrap',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
          }}>
            By {post.author}
          </span>
          <span className="mono-caption" style={{ color: 'var(--burgundy)' }}>
            {post.read_time}
          </span>
          <span className="mono-caption">
            {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
          {post.tags.map((t) => (
            <span key={t} className="tag" style={{ color: 'var(--burgundy)', background: 'var(--burgundy-dim)', borderColor: 'rgba(124,45,65,0.12)' }}>{t}</span>
          ))}
        </div>

        <div className="surface" style={{ padding: '40px 36px' }}>
          {renderContent(post.content)}
        </div>
      </div>
    </section>
  )
}
