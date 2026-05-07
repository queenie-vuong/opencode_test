import { Router } from 'express'
import db from '../db.js'

export const blogRouter = Router()

blogRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM blog_posts ORDER BY created_at DESC').all() as any[]
  const posts = rows.map(r => ({ ...r, tags: JSON.parse(r.tags) }))
  res.json(posts)
})

blogRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as any
  if (!row) return res.status(404).json({ error: 'Post not found' })
  res.json({ ...row, tags: JSON.parse(row.tags) })
})
