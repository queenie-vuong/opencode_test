import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'

const mockProjects: Project[] = [
  {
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
  {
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
  {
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
  {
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
  {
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
  {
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
]

export default function Projects() {
  const [projects] = useState<Project[]>(mockProjects)
  const [filter, setFilter] = useState<string>('all')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const categories = ['all', ...Array.from(new Set(projects.map(p => p.category)))]
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span className="tag-gold">The Collection</span>
          <h1 style={{ marginTop: '20px', marginBottom: '16px' }}>
            Specimen <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Archive</span>
          </h1>
          <p style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '1.05rem',
          }}>
            A curated selection of digital specimens, each carefully cultivated 
            and preserved for your examination.
          </p>
        </div>

        {/* Filter */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '48px',
            flexWrap: 'wrap',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              style={{
                padding: '10px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                background: filter === category ? 'var(--forest)' : 'transparent',
                color: filter === category ? 'var(--parchment)' : 'var(--forest)',
                border: '1.5px solid var(--forest)',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize',
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid-specimens">
          {filteredProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              style={{
                textDecoration: 'none',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${(index % 3) * 0.1 + 0.2}s`,
              }}
            >
              <div className="specimen-card" style={{ height: '100%' }}>
                {/* Specimen Label */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '20px',
                  paddingBottom: '16px',
                  borderBottom: '1px dashed var(--parchment-darker)',
                }}>
                  <div>
                    <span className="caption" style={{ display: 'block', marginBottom: '4px' }}>
                      {project.category}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.8rem',
                      color: 'var(--sage)',
                    }}>
                      Specimen No. {String(project.id).padStart(3, '0')}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    color: 'var(--gold)',
                  }}>
                    {project.year}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{
                  marginBottom: '12px',
                  color: 'var(--forest)',
                  fontSize: '1.5rem',
                }}>
                  {project.title}
                </h3>

                {/* Description */}
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: '24px',
                  color: 'var(--ink-light)',
                }}>
                  {project.description}
                </p>

                {/* Technologies */}
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap',
                }}>
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span 
                      key={tech} 
                      className="tag-botanical"
                      style={{ fontSize: '0.65rem' }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="tag-botanical" style={{ fontSize: '0.65rem' }}>
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Hover indicator */}
                <div style={{
                  marginTop: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  color: 'var(--burgundy)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }} className="hover-indicator">
                  <span>Examine specimen</span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--sage)', fontStyle: 'italic' }}>
              No specimens found in this category.
            </p>
          </div>
        )}
      </div>

      <style>{`
        .specimen-card:hover .hover-indicator {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  )
}
