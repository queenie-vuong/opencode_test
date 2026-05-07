export interface Project {
  id?: number
  slug: string
  title: string
  description: string
  content?: string
  featured: boolean
  technologies: string[]
  created_at?: string
}

export interface BlogPost {
  id?: number
  slug: string
  title: string
  excerpt: string
  content: string
  published_at?: string
}

export interface ContactMessage {
  id?: number
  name: string
  email: string
  subject: string
  message: string
  created_at?: string
}

export interface About {
  id?: number
  bio: string
  skills: string[]
  updated_at?: string
}