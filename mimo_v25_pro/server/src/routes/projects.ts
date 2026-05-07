import { Router } from 'express'
import db from '../db.js'

export const projectsRouter = Router()

projectsRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all() as any[]
  const projects = rows.map(r => ({ ...r, technologies: JSON.parse(r.technologies), featured: !!r.featured }))
  res.json(projects)
})

projectsRouter.get('/featured', (_req, res) => {
  const rows = db.prepare('SELECT * FROM projects WHERE featured = 1 ORDER BY created_at DESC').all() as any[]
  const projects = rows.map(r => ({ ...r, technologies: JSON.parse(r.technologies), featured: !!r.featured }))
  res.json(projects)
})

projectsRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as any
  if (!row) return res.status(404).json({ error: 'Project not found' })
  res.json({ ...row, technologies: JSON.parse(row.technologies), featured: !!row.featured })
})
