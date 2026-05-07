import { Router } from 'express'
import db from '../db.js'

export const blogRouter = Router()

blogRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM blog_posts ORDER BY published_at DESC').all()
  res.json(rows)
})

blogRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as any
  if (!row) return res.status(404).json({ error: 'Post not found' })
  res.json(row)
})