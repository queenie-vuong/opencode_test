import { Router } from 'express'
import db from '../db.js'

export const projectsRouter = Router()

projectsRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all()
  const projects = rows.map((r: any) => ({
    ...r,
    featured: Boolean(r.featured),
    technologies: JSON.parse(r.technologies || '[]'),
  }))
  res.json(projects)
})

projectsRouter.get('/featured', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects WHERE featured = 1 LIMIT 6').all()
  const projects = rows.map((r: any) => ({
    ...r,
    featured: true,
    technologies: JSON.parse(r.technologies || '[]'),
  }))
  res.json(projects)
})

projectsRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as any
  if (!row) return res.status(404).json({ error: 'Project not found' })
  res.json({
    ...row,
    featured: Boolean(row.featured),
    technologies: JSON.parse(row.technologies || '[]'),
  })
})

projectsRouter.post('/', (req, res) => {
  const { slug, title, description, content, featured, technologies } = req.body
  if (!slug || !title || !description) {
    return res.status(400).json({ error: 'slug, title, description required' })
  }
  const stmt = db.prepare(`
    INSERT INTO projects (slug, title, description, content, featured, technologies)
    VALUES (?, ?, ?, ?, ?, ?)
  `)
  try {
    const result = stmt.run(slug, title, description, content || '', featured ? 1 : 0, JSON.stringify(technologies || []))
    res.json({ id: result.lastInsertRowid, slug, title, description, content, featured: Boolean(featured), technologies })
  } catch (e: any) {
    res.status(400).json({ error: e.message })
  }
})