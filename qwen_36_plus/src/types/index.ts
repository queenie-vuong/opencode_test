export interface Project {
  id: number
  title: string
  slug: string
  description: string
  content: string
  image: string | null
  technologies: string[]
  github_url: string | null
  live_url: string | null
  featured: number
  created_at: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  tags: string[]
  read_time: string
  created_at: string
}

export interface ContactMessage {
  id: number
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

export interface About {
  id: number
  title: string
  bio: string
  skills: string[]
  experience: string
  updated_at: string
}
