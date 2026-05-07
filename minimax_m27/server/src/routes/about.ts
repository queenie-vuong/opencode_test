import { Router } from 'express'
import db from '../db.js'

export const aboutRouter = Router()

aboutRouter.get('/', (_req, res) => {
  let row = db.prepare('SELECT * FROM about WHERE id = 1').get() as any
  if (!row) {
    db.prepare('INSERT INTO about (id, bio, skills) VALUES (1, ?, ?)').run(
      'AI researcher and engineer exploring the boundaries of machine intelligence.',
      '["TypeScript", "Python", "React", "Node.js", "Machine Learning"]'
    )
    row = db.prepare('SELECT * FROM about WHERE id = 1').get()
  }
  res.json({
    ...row,
    skills: JSON.parse(row?.skills || '[]'),
  })
})