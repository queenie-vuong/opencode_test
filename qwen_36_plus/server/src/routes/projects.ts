import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (_req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all()
  res.json(projects.map((p: any) => ({
    ...p,
    technologies: JSON.parse(p.technologies || '[]'),
  })))
})

router.get('/featured', (_req, res) => {
  const projects = db.prepare('SELECT * FROM projects WHERE featured = 1 ORDER BY created_at DESC').all()
  res.json(projects.map((p: any) => ({
    ...p,
    technologies: JSON.parse(p.technologies || '[]'),
  })))
})

router.get('/:slug', (req, res) => {
  const project = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug)
  if (!project) return res.status(404).json({ error: 'Project not found' })
  res.json({
    ...project,
    technologies: JSON.parse(project.technologies || '[]'),
  })
})

router.post('/', (req, res) => {
  const { title, slug, description, content, technologies, github_url, live_url, featured } = req.body
  const result = db.prepare(
    'INSERT INTO projects (title, slug, description, content, technologies, github_url, live_url, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(title, slug, description, content, JSON.stringify(technologies || []), github_url, live_url, featured ? 1 : 0)
  res.status(201).json({ id: result.lastInsertRowid })
})

router.put('/:slug', (req, res) => {
  const { title, description, content, technologies, github_url, live_url, featured } = req.body
  db.prepare(
    'UPDATE projects SET title = ?, description = ?, content = ?, technologies = ?, github_url = ?, live_url = ?, featured = ? WHERE slug = ?'
  ).run(title, description, content, JSON.stringify(technologies || []), github_url, live_url, featured ? 1 : 0, req.params.slug)
  res.json({ ok: true })
})

router.delete('/:slug', (req, res) => {
  db.prepare('DELETE FROM projects WHERE slug = ?').run(req.params.slug)
  res.json({ ok: true })
})

export default router
