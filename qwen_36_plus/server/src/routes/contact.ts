import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (_req, res) => {
  const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all()
  res.json(contacts)
})

router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body
  const result = db.prepare(
    'INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)'
  ).run(name, email, subject, message)
  res.status(201).json({ id: result.lastInsertRowid, ok: true })
})

export default router
