import { Router } from 'express'
import db from '../db.js'

export const contactRouter = Router()

contactRouter.post('/', (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }
  const result = db.prepare(
    'INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)'
  ).run(name, email, subject, message)
  const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(contact)
})
