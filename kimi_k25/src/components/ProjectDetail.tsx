import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Project } from '../types'

const mockProjects: Record<string, Project> = {
  fernfolio: {
    id: '1',
    slug: 'fernfolio',
    title: 'Fernfolio',
    description: 'A digital herbarium interface for cataloging and sharing botanical collections with elegant visualization tools.',
    longDescription: 'Fernfolio bridges the gap between traditional botanical illustration and modern digital archiving. Users can catalog specimens with rich metadata, upload high-resolution imagery, and generate beautiful visualizations of their collections. The interface draws inspiration from 19th-century naturalist journals while providing cutting-edge search and filtering capabilities.',
    category: 'Web Application',
    year: '2026',
    technologies: ['React', 'D3.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    featured: true,
  },
  lunaria: {
    id: '2',
    slug: 'lunaria',
    title: 'Lunaria',
    description: 'An immersive storytelling platform that weaves narratives through interconnected botanical metaphors.',
    longDescription: 'Named after the honesty plant with its translucent seed pods, Lunaria reveals stories layer by layer. Writers create branching narratives where each decision point blooms like a flower, offering readers multiple pathways through carefully crafted worlds. The platform uses procedural generation to create unique reading experiences while maintaining authorial intent.',
    category: 'Creative Platform',
    year: '2025',
    technologies: ['Vue', 'WebGL', 'Node.js', 'MongoDB', 'WebSockets'],
    featured: true,
  },
  'sylvan-notes': {
    id: '3',
    slug: 'sylvan-notes',
    title: 'Sylvan Notes',
    description: 'A contemplative writing environment designed to mirror the peaceful rhythm of a forest walk.',
    longDescription: 'Sylvan Notes strips away the distractions of modern word processors to create a space for deep thought. Features include typewriter mode with gentle soundscapes, zen-like minimal interface, and a unique "path" system that organizes writing as a journey through different landscapes of thought.',
    category: 'Productivity Tool',
    year: '2025',
    technologies: ['Electron', 'SQLite', 'Rust', 'Tauri'],
    featured: true,
  },
  'mycelium-network': {
    id: '4',
    slug: 'mycelium-network',
    title: 'Mycelium Network',
    description: 'A decentralized knowledge graph inspired by the interconnected nature of fungal networks.',
    longDescription: 'Just as mycelium connects trees in a forest, this platform connects ideas across disciplines. Users create nodes of knowledge that organically link to related concepts, forming an ever-growing web of understanding. The visualization engine renders these connections as a living, breathing ecosystem.',
    category: 'Knowledge Management',
    year: '2025',
    technologies: ['GraphQL', 'Neo4j', 'React', 'Three.js', 'IPFS'],
    featured: false,
  },
  'pressed-memories': {
    id: '5',
    slug: 'pressed-memories',
    title: 'Pressed Memories',
    description: 'A digital preservation system for archiving family histories using botanical preservation metaphors.',
    longDescription: 'Pressed Memories treats photographs, letters, and recordings as specimens to be carefully preserved. Each memory is tagged with temporal and geographical metadata, then arranged in beautiful digital herbarium sheets that tell the story of a family across generations.',
    category: 'Archive System',
    year: '2024',
    technologies: ['Svelte', 'Python', 'TensorFlow', 'Elasticsearch'],
    featured: false,
  },
  'botanica-ai': {
    id: '6',
    slug: 'botanica-ai',
    title: 'Botanica AI',
    description: 'Machine learning models trained on botanical datasets for species identification and classification.',
    longDescription: 'Botanica AI represents years of training on millions of botanical images. The system can identify plants from photos with remarkable accuracy, suggest care instructions, and even predict blooming times based on environmental conditions.',
    category: 'Machine Learning',
    year: '2024',
    technologies: ['PyTorch', 'FastAPI', 'React Native', 'Docker'],
    featured: false,
  },
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (slug && mockProjects[slug]) {
      setProject(mockProjects[slug])
      setTimeout(() => setLoaded(true), 100)
    }
  }, [slug])

  if (!project) {
    return (
      <section className="section" style={{ paddingTop: '140px' }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <h2>Specimen Not Found</h2>
          <p style={{ marginBottom: '32px' }}>
            This specimen appears to be missing from our collection.
          </p>
          <Link to="/projects" className="btn-outline-ornate">
            Return to Collection
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner">
        {/* Back link */}
        <div
          style={{
            marginBottom: '40px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <Link 
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-heading)',
              color: 'var(--sage)',
            }}
          >
            <span>←</span>
            <span>Back to Collection</span>
          </Link>
        </div>

        {/* Specimen Header */}
        <div 
          className="card-paper"
          style={{
            marginBottom: '48px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Label */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '32px',
            paddingBottom: '24px',
            borderBottom: '2px solid var(--parchment-darker)',
          }}>
            <div>
              <span className="tag-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>
                {project.category}
              </span>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                color: 'var(--sage)',
                marginTop: '8px',
              }}>
                Specimen No. {String(project.id).padStart(3, '0')} • Collection of 2026
              </div>
            </div>
            <div style={{
              textAlign: 'right',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                color: 'var(--gold)',
              }}>
                {project.year}
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--sage)',
              }}>
                Date Collected
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            marginBottom: '24px',
          }}>
            {project.title}
          </h1>

          {/* Description */}
          <p style={{
            fontSize: '1.1rem',
            lineHeight: 1.8,
            marginBottom: '32px',
          }}>
            {project.description}
          </p>
        </div>

        {/* Full Description */}
        <div
          style={{
            marginBottom: '48px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            marginBottom: '20px',
            color: 'var(--burgundy)',
          }}>
            Botanical Notes
          </h2>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: 1.85,
            maxWidth: 'none',
          }}>
            {project.longDescription}
          </p>
        </div>

        {/* Technologies */}
        <div
          style={{
            marginBottom: '48px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          }}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            marginBottom: '20px',
            color: 'var(--burgundy)',
          }}>
            Classification
          </h2>
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            {project.technologies.map((tech) => (
              <span 
                key={tech} 
                className="tag-botanical"
                style={{
                  padding: '10px 20px',
                  fontSize: '0.85rem',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '40px',
            borderTop: '1px solid var(--parchment-darker)',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
          }}
        >
          <Link to="/projects" className="btn-outline-ornate">
            ← All Specimens
          </Link>
          <Link to="/contact" className="btn-ornate">
            Inquire About This Specimen
          </Link>
        </div>
      </div>
    </section>
  )
}
