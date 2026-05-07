import { Router } from 'express'
import db from '../db.js'

export const aboutRouter = Router()

interface AboutRow {
  id: number
  title: string
  bio: string
  skills: string
  experience: string
  updated_at: string
}

function serialize(row: AboutRow) {
  return { ...row, skills: JSON.parse(row.skills) }
}

aboutRouter.get('/', (_req, res) => {
  const row = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow | undefined
  if (!row) return res.status(404).json({ error: 'About info not found' })
  res.json(serialize(row))
})

aboutRouter.put('/', (req, res) => {
  const existing = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow | undefined
  if (!existing) return res.status(404).json({ error: 'About info not found' })
  const updated = { ...existing, ...req.body, skills: JSON.stringify(req.body.skills || JSON.parse(existing.skills)) }
  db.prepare('UPDATE about SET title = ?, bio = ?, skills = ?, experience = ?, updated_at = datetime(\'now\') WHERE id = 1').run(updated.title, updated.bio, updated.skills, updated.experience)
  const row = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow
  res.json(serialize(row))
})