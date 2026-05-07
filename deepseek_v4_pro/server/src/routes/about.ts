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
  return {
    ...row,
    skills: JSON.parse(row.skills),
  }
}

aboutRouter.get('/', (_req, res) => {
  const row = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow | undefined
  if (!row) return res.status(404).json({ error: 'About not found' })
  res.json(serialize(row))
})

aboutRouter.put('/', (req, res) => {
  const { title, bio, skills, experience } = req.body
  const existing = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow

  db.prepare(`
    UPDATE about SET title = ?, bio = ?, skills = ?, experience = ?, updated_at = datetime('now')
    WHERE id = 1
  `).run(
    title ?? existing?.title ?? '',
    bio ?? existing?.bio ?? '',
    JSON.stringify(skills ?? JSON.parse(existing?.skills ?? '[]')),
    experience ?? existing?.experience ?? ''
  )

  const row = db.prepare('SELECT * FROM about WHERE id = 1').get() as AboutRow
  res.json(serialize(row))
})
