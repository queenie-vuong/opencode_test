import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    api.projects.get(slug)
      .then(setProject)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '60%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 20, width: '40%', marginBottom: 8 }} />
          <div className="skeleton" style={{ height: 20, width: '30%', marginBottom: 32 }} />
          <div className="skeleton" style={{ height: 300 }} />
        </div>
      </section>
    )
  }

  if (!project) {
    return (
      <section className="section" style={{ paddingTop: 140, textAlign: 'center' }}>
        <h2>Manuscript not found</h2>
        <Link to="/projects" className="btn-outline" style={{ marginTop: 24 }}>
          ← Return to the Collection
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
      } else if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
        elements.push(<p key={i}><strong>{trimmed.replace(/\*\*/g, '')}</strong></p>)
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
          to="/projects"
          className="mono-caption"
          style={{ display: 'inline-block', marginBottom: 24, color: 'var(--gold)', textDecoration: 'none' }}
        >
          ← All Works
        </Link>

        <h1>{project.title}</h1>

        <div style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 16,
          marginTop: 12,
        }}>
          {project.technologies.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 16, marginBottom: 40 }}>
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ padding: '10px 24px', fontSize: '0.85rem' }}
            >
              GitHub
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>↗</span>
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '10px 24px', fontSize: '0.85rem' }}
            >
              Live Demo
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>↗</span>
            </a>
          )}
        </div>

        <div className="surface" style={{ padding: '40px 36px' }}>
          {renderContent(project.content)}
        </div>
      </div>
    </section>
  )
}
