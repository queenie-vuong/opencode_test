import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (_req, res) => {
  const posts = db.prepare('SELECT id, title, slug, excerpt, author, tags, read_time, created_at FROM blog_posts ORDER BY created_at DESC').all()
  res.json(posts.map((p: any) => ({
    ...p,
    tags: JSON.parse(p.tags || '[]'),
  })))
})

router.get('/:slug', (req, res) => {
  const post = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug)
  if (!post) return res.status(404).json({ error: 'Post not found' })
  res.json({
    ...post,
    tags: JSON.parse(post.tags || '[]'),
  })
})

router.post('/', (req, res) => {
  const { title, slug, excerpt, content, author, tags, read_time } = req.body
  const result = db.prepare(
    'INSERT INTO blog_posts (title, slug, excerpt, content, author, tags, read_time) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(title, slug, excerpt, content, author, JSON.stringify(tags || []), read_time)
  res.status(201).json({ id: result.lastInsertRowid })
})

router.put('/:slug', (req, res) => {
  const { title, excerpt, content, author, tags, read_time } = req.body
  db.prepare(
    'UPDATE blog_posts SET title = ?, excerpt = ?, content = ?, author = ?, tags = ?, read_time = ? WHERE slug = ?'
  ).run(title, excerpt, content, author, JSON.stringify(tags || []), read_time, req.params.slug)
  res.json({ ok: true })
})

router.delete('/:slug', (req, res) => {
  db.prepare('DELETE FROM blog_posts WHERE slug = ?').run(req.params.slug)
  res.json({ ok: true })
})

export default router
