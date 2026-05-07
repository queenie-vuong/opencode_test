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
  const { title, slug, description, content, image_url, technologies, github_url, live_url, featured } = req.body
  if (!title || !slug) return res.status(400).json({ error: 'title and slug are required' })

  try {
    const result = db.prepare(`
      INSERT INTO projects (title, slug, description, content, image_url, technologies, github_url, live_url, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, slug,
      description || '', content || '', image_url || '',
      JSON.stringify(technologies || []),
      github_url || '', live_url || '',
      featured ? 1 : 0
    )
    const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid) as ProjectRow
    res.status(201).json(serialize(row))
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    res.status(409).json({ error: msg })
  }
})

projectsRouter.put('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow | undefined
  if (!existing) return res.status(404).json({ error: 'Project not found' })

  const { title, slug, description, content, image_url, technologies, github_url, live_url, featured } = req.body
  const newSlug = slug || existing.slug

  db.prepare(`
    UPDATE projects SET title = ?, slug = ?, description = ?, content = ?, image_url = ?,
      technologies = ?, github_url = ?, live_url = ?, featured = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    title || existing.title, newSlug,
    description ?? existing.description,
    content ?? existing.content,
    image_url ?? existing.image_url,
    JSON.stringify(technologies ?? JSON.parse(existing.technologies)),
    github_url ?? existing.github_url,
    live_url ?? existing.live_url,
    featured !== undefined ? (featured ? 1 : 0) : existing.featured,
    existing.id
  )

  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(existing.id) as ProjectRow
  res.json(serialize(row))
})

projectsRouter.delete('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as ProjectRow | undefined
  if (!existing) return res.status(404).json({ error: 'Project not found' })

  db.prepare('DELETE FROM projects WHERE id = ?').run(existing.id)
  res.json({ ok: true })
})
