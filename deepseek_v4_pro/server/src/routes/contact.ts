import { Router } from 'express'
import db from '../db.js'

export const contactRouter = Router()

interface ContactRow {
  id: number
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

contactRouter.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all() as ContactRow[]
  res.json(rows)
})

contactRouter.post('/', (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'name, email, subject, and message are required' })
  }

  const result = db.prepare(`
    INSERT INTO contacts (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `).run(name, email, subject, message)

  const row = db.prepare('SELECT * FROM contacts WHERE id = ?').get(result.lastInsertRowid) as ContactRow
  res.status(201).json(row)
})
