import http from 'http'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const PORT = 11227

// Mock data
const projects = [
  {
    id: '1',
    slug: 'fernfolio',
    title: 'Fernfolio',
    description: 'A digital herbarium interface for cataloging and sharing botanical collections.',
    category: 'Web Application',
    year: '2026',
    technologies: ['React', 'D3.js', 'TypeScript', 'PostgreSQL'],
    featured: true
  },
  {
    id: '2',
    slug: 'lunaria',
    title: 'Lunaria',
    description: 'An immersive storytelling platform with branching narratives.',
    category: 'Creative Platform',
    year: '2025',
    technologies: ['Vue', 'WebGL', 'Node.js', 'MongoDB'],
    featured: true
  },
  {
    id: '3',
    slug: 'sylvan-notes',
    title: 'Sylvan Notes',
    description: 'A contemplative writing environment for deep thought.',
    category: 'Productivity Tool',
    year: '2025',
    technologies: ['Electron', 'SQLite', 'Rust'],
    featured: true
  }
]

const blogPosts = [
  {
    id: '1',
    slug: 'the-art-of-pressing-digital-flowers',
    title: 'The Art of Pressing Digital Flowers',
    excerpt: 'On preserving the ephemeral nature of digital creations.',
    date: '2026-01-15',
    category: 'Essays',
    readTime: '8 min read'
  },
  {
    id: '2',
    slug: 'seasons-of-creation',
    title: 'Seasons of Creation',
    excerpt: 'Understanding the natural rhythms of creative work.',
    date: '2025-12-03',
    category: 'Reflections',
    readTime: '6 min read'
  },
  {
    id: '3',
    slug: 'the-language-of-leaves',
    title: 'The Language of Leaves',
    excerpt: 'How botanical terminology can enrich our understanding of code.',
    date: '2025-11-20',
    category: 'Technical',
    readTime: '12 min read'
  }
]

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Content-Type', 'application/json')

  if (req.method === 'OPTIONS') {
    res.writeHead(200)
    res.end()
    return
  }

  const url = new URL(req.url, `http://${req.headers.host}`)
  const pathname = url.pathname

  // API Routes
  if (pathname === '/api/projects') {
    res.writeHead(200)
    res.end(JSON.stringify({ projects }))
    return
  }

  if (pathname === '/api/projects/featured') {
    res.writeHead(200)
    res.end(JSON.stringify({ projects: projects.filter(p => p.featured) }))
    return
  }

  if (pathname.startsWith('/api/projects/')) {
    const slug = pathname.replace('/api/projects/', '')
    const project = projects.find(p => p.slug === slug)
    if (project) {
      res.writeHead(200)
      res.end(JSON.stringify({ project }))
    } else {
      res.writeHead(404)
      res.end(JSON.stringify({ error: 'Project not found' }))
    }
    return
  }

  if (pathname === '/api/posts') {
    res.writeHead(200)
    res.end(JSON.stringify({ posts: blogPosts }))
    return
  }

  if (pathname.startsWith('/api/posts/')) {
    const slug = pathname.replace('/api/posts/', '')
    const post = blogPosts.find(p => p.slug === slug)
    if (post) {
      res.writeHead(200)
      res.end(JSON.stringify({ post }))
    } else {
      res.writeHead(404)
      res.end(JSON.stringify({ error: 'Post not found' }))
    }
    return
  }

  if (pathname === '/api/health') {
    res.writeHead(200)
    res.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }))
    return
  }

  // 404 for unknown routes
  res.writeHead(404)
  res.end(JSON.stringify({ error: 'Not found' }))
})

server.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🌿 The Digital Conservatory - API Server 🌿           ║
║                                                          ║
║   Server running on http://localhost:${PORT}              ║
║                                                          ║
║   Available endpoints:                                   ║
║   • GET /api/health         - Health check               ║
║   • GET /api/projects       - All projects               ║
║   • GET /api/projects/featured - Featured projects       ║
║   • GET /api/projects/:slug - Single project             ║
║   • GET /api/posts          - All blog posts             ║
║   • GET /api/posts/:slug    - Single blog post           ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `)
})
