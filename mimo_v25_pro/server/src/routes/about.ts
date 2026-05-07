import { Router } from 'express'
import db from '../db.js'

export const aboutRouter = Router()

aboutRouter.get('/', (_req, res) => {
  const row = db.prepare('SELECT * FROM about WHERE id = 1').get() as any
  if (!row) return res.status(404).json({ error: 'About not found' })
  res.json({ ...row, skills: JSON.parse(row.skills) })
})
