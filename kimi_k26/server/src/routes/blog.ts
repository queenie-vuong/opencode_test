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
  return {
    ...row,
    tags: JSON.parse(row.tags),
  }
}

blogRouter.get('/', (_req, res) => {
  const rows = db.prepare(`
    SELECT id, title, slug, excerpt, image_url, tags, author, read_time, created_at
    FROM blog_posts ORDER BY created_at DESC
  `).all() as BlogRow[]
  res.json(rows.map(serialize))
})

blogRouter.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!row) return res.status(404).json({ error: 'Blog post not found' })
  res.json(serialize(row))
})

blogRouter.post('/', (req, res) => {
  const { title, slug, excerpt, content, image_url, tags, author, read_time } = req.body
  if (!title || !slug) return res.status(400).json({ error: 'title and slug are required' })

  try {
    const result = db.prepare(`
      INSERT INTO blog_posts (title, slug, excerpt, content, image_url, tags, author, read_time)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, slug,
      excerpt || '', content || '', image_url || '',
      JSON.stringify(tags || []),
      author || 'Kimi K2.6 Athenaeum',
      read_time || '5 min'
    )
    const row = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(result.lastInsertRowid) as BlogRow
    res.status(201).json(serialize(row))
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    res.status(409).json({ error: msg })
  }
})

blogRouter.put('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!existing) return res.status(404).json({ error: 'Blog post not found' })

  const { title, slug, excerpt, content, image_url, tags, author, read_time } = req.body
  const newSlug = slug || existing.slug

  db.prepare(`
    UPDATE blog_posts SET title = ?, slug = ?, excerpt = ?, content = ?, image_url = ?,
      tags = ?, author = ?, read_time = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    title || existing.title, newSlug,
    excerpt ?? existing.excerpt,
    content ?? existing.content,
    image_url ?? existing.image_url,
    JSON.stringify(tags ?? JSON.parse(existing.tags)),
    author || existing.author,
    read_time || existing.read_time,
    existing.id
  )

  const row = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(existing.id) as BlogRow
  res.json(serialize(row))
})

blogRouter.delete('/:slug', (req, res) => {
  const existing = db.prepare('SELECT * FROM blog_posts WHERE slug = ?').get(req.params.slug) as BlogRow | undefined
  if (!existing) return res.status(404).json({ error: 'Blog post not found' })

  db.prepare('DELETE FROM blog_posts WHERE id = ?').run(existing.id)
  res.json({ ok: true })
})
