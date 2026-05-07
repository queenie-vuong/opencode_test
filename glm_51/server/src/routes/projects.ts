import { Router } from 'express'
import db from '../db.js'

export const projectsRouter = Router()

interface ProjectRow {
  id: number
  title: string
  slug: string
  description: string
  content: string
  image_url: string
  technologies: string
  github_url: string
  live_url: string
  featured: number
  created_at: string
  updated_at: string
}

function serialize(row: ProjectRow) {
  return {
    ...row,
    technologies: JSON.parse(row.technologies),
    featured: Boolean(row.featured),
  }
}

projectsRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all() as ProjectRow[]
  res.json(rows.map(serialize))
})

projectsRouter.get('/featured', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects WHERE featured = 1 ORDER BY created_at DESC').all() as ProjectRow[]
  res.json(rows.map(serialize))
})

projectsRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow | undefined
  if (!row) return res.status(404).json({ error: 'Project not found' })
  res.json(serialize(row))
})

projectsRouter.post('/', (req, res) => {
  const { title, slug, description } = req.body
  if (!title || !slug) return res.status(400).json({ error: 'Title and slug are required' })
  const result = db.prepare(`
    INSERT INTO projects (title, slug, description, content, image_url, technologies, github_url, live_url, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    title, slug, description || '', req.body.content || '', req.body.image_url || '',
    JSON.stringify(req.body.technologies || []), req.body.github_url || '', req.body.live_url || '',
    req.body.featured ? 1 : 0
  )
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid) as ProjectRow
  res.status(201).json(serialize(row))
})

projectsRouter.put('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow | undefined
  if (!existing) return res.status(404).json({ error: 'Project not found' })
  const updated = { ...existing, ...req.body, technologies: JSON.stringify(req.body.technologies || JSON.parse(existing.technologies)) }
  db.prepare(`
    UPDATE projects SET title = ?, description = ?, content = ?, image_url = ?, technologies = ?,
    github_url = ?, live_url = ?, featured = ?, updated_at = datetime('now') WHERE slug = ?
  `).run(updated.title, updated.description, updated.content, updated.image_url, updated.technologies, updated.github_url, updated.live_url, updated.featured ? 1 : 0, req.params.slug)
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow
  res.json(serialize(row))
})

projectsRouter.delete('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow | undefined
  if (!existing) return res.status(404).json({ error: 'Project not found' })
  db.prepare('DELETE FROM projects WHERE slug = ?').run(req.params.slug)
  res.json({ success: true })
})