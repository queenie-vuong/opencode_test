export interface Project {
  id: number
  title: string
  slug: string
  description: string
  content: string
  image_url: string
  technologies: string[]
  github_url: string
  live_url: string
  featured: boolean
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  image_url: string
  tags: string[]
  author: string
  read_time: string
  created_at: string
  updated_at: string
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
