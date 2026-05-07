import { Router } from 'express'
import db from '../db.js'

export const blogRouter = Router()

interface BlogRow {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  image_url: string
  tags: string
  author: string
  read_time: string
  created_at: string
  updated_at: string
}

function serialize(row: BlogRow) {
  return { ...row, tags: JSON.parse(row.tags) }
}

blogRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT id, title, slug, excerpt, image_url, tags, author, read_time, created_at FROM blog_posts ORDER BY created_at DESC').all() as BlogRow[]
  res.json(rows.map(serialize))
})

blogRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!row) return res.status(404).json({ error: 'Post not found' })
  res.json(serialize(row))
})

blogRouter.post('/', (req, res) => {
  const { title, slug } = req.body
  if (!title || !slug) return res.status(400).json({ error: 'Title and slug are required' })
  const result = db.prepare(`
    INSERT INTO blog_posts (title, slug, excerpt, content, image_url, tags, author, read_time)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    title, slug, req.body.excerpt || '', req.body.content || '', req.body.image_url || '',
    JSON.stringify(req.body.tags || []), req.body.author || 'GLM Team', req.body.read_time || '5 min'
  )
  const row = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(result.lastInsertRowid) as BlogRow
  res.status(201).json(serialize(row))
})

blogRouter.put('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!existing) return res.status(404).json({ error: 'Post not found' })
  const updated = { ...existing, ...req.body, tags: JSON.stringify(req.body.tags || JSON.parse(existing.tags)) }
  db.prepare(`
    UPDATE blog_posts SET title = ?, excerpt = ?, content = ?, image_url = ?, tags = ?,
    author = ?, read_time = ?, updated_at = datetime('now') WHERE slug = ?
  `).run(updated.title, updated.excerpt, updated.content, updated.image_url, updated.tags, updated.author, updated.read_time, req.params.slug)
  const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow
  res.json(serialize(row))
})

blogRouter.delete('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!existing) return res.status(404).json({ error: 'Post not found' })
  db.prepare('DELETE FROM blog_posts WHERE slug = ?').run(req.params.slug)
  res.json({ success: true })
})