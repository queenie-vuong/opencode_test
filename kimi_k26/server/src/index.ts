import express from 'express'
import cors from 'cors'
import db from './db.js'
import { projectsRouter } from './routes/projects.js'
import { blogRouter } from './routes/blog.js'
import { contactRouter } from './routes/contact.js'
import { aboutRouter } from './routes/about.js'

const app = express()
const PORT = process.env.PORT ?? 11228

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  const { total: projectCount } = db.prepare('SELECT COUNT(*) as total FROM projects').get() as { total: number }
  const { total: blogCount } = db.prepare('SELECT COUNT(*) as total FROM blog_posts').get() as { total: number }
  res.json({ status: 'ok', db: 'connected', projects: projectCount, blogPosts: blogCount })
})

app.use('/api/projects', projectsRouter)
app.use('/api/blog', blogRouter)
app.use('/api/contact', contactRouter)
app.use('/api/about', aboutRouter)

app.listen(PORT, () => {
  console.log(`[server] Kimi K2.6 Athenaeum API running on http://localhost:${PORT}`)
})
