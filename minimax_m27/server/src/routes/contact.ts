import { Router } from 'express'
import db from '../db.js'

export const contactRouter = Router()

contactRouter.post('/', (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields required' })
  }
  const stmt = db.prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)')
  const result = stmt.run(name, email, subject, message)
  res.json({ id: result.lastInsertRowid, name, email, subject, message })
})