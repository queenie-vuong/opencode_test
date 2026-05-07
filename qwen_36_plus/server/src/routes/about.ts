import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (_req, res) => {
  const about = db.prepare('SELECT * FROM about LIMIT 1').get()
  if (!about) return res.status(404).json({ error: 'About not found' })
  res.json({
    ...about,
    skills: JSON.parse(about.skills || '[]'),
  })
})

router.put('/', (req, res) => {
  const { title, bio, skills, experience } = req.body
  db.prepare(
    'UPDATE about SET title = ?, bio = ?, skills = ?, experience = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1'
  ).run(title, bio, JSON.stringify(skills || []), experience)
  res.json({ ok: true })
})

export default router
