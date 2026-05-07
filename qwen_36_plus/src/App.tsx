import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './components/Home'
import { Projects } from './components/Projects'
import { ProjectDetail } from './components/ProjectDetail'
import { Blog } from './components/Blog'
import { BlogPost } from './components/BlogPost'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { NotFound } from './components/NotFound'
import './styles/theme.css'
import './styles/components.css'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
