export interface Project {
  id: string
  slug: string
  title: string
  description: string
  longDescription?: string
  category: string
  year: string
  technologies: string[]
  featured: boolean
  image?: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content?: string
  date: string
  category: string
  tags: string[]
  readTime: string
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}
