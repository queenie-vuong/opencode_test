import type { Project, BlogPost, ContactMessage, About } from '../types'

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export const api = {
  projects: {
    list: () => fetchApi<Project[]>('/projects'),
    featured: () => fetchApi<Project[]>('/projects/featured'),
    get: (slug: string) => fetchApi<Project>(`/projects/${slug}`),
  },
  blog: {
    list: () => fetchApi<BlogPost[]>('/blog'),
    get: (slug: string) => fetchApi<BlogPost>(`/blog/${slug}`),
  },
  about: {
    get: () => fetchApi<About>('/about'),
  },
  contact: {
    submit: (data: Omit<ContactMessage, 'id' | 'created_at'>) =>
      fetchApi<{ id: number; ok: boolean }>('/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },
}
