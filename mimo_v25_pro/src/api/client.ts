import type { Project, BlogPost, ContactMessage, About } from '../types'

const BASE = '/api'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || `Request failed: ${res.status}`)
  }
  return res.json()
}

export const api = {
  projects: {
    list: () => request<Project[]>('/projects'),
    featured: () => request<Project[]>('/projects/featured'),
    get: (slug: string) => request<Project>(`/projects/${slug}`),
    create: (data: Partial<Project>) =>
      request<Project>('/projects', { method: 'POST', body: JSON.stringify(data) }),
  },
  blog: {
    list: () => request<BlogPost[]>('/blog'),
    get: (slug: string) => request<BlogPost>(`/blog/${slug}`),
  },
  contact: {
    send: (data: { name: string; email: string; subject: string; message: string }) =>
      request<ContactMessage>('/contact', { method: 'POST', body: JSON.stringify(data) }),
  },
  about: {
    get: () => request<About>('/about'),
  },
}
