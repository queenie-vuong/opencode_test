import express from 'express'
import cors from 'cors'
import { initDb } from './db.js'
import projectsRouter from './routes/projects.js'
import blogRouter from './routes/blog.js'
import aboutRouter from './routes/about.js'
import contactRouter from './routes/contact.js'

const app = express()
const PORT = 11220

app.use(cors())
app.use(express.json())

initDb()

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', port: PORT })
})

app.use('/api/projects', projectsRouter)
app.use('/api/blog', blogRouter)
app.use('/api/about', aboutRouter)
app.use('/api/contact', contactRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
