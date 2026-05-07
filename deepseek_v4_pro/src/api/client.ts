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
    list: () => request<import('../types').Project[]>('/projects'),
    featured: () => request<import('../types').Project[]>('/projects/featured'),
    get: (slug: string) => request<import('../types').Project>(`/projects/${slug}`),
    create: (data: Partial<import('../types').Project>) =>
      request<import('../types').Project>('/projects', { method: 'POST', body: JSON.stringify(data) }),
  },
  blog: {
    list: () => request<import('../types').BlogPost[]>('/blog'),
    get: (slug: string) => request<import('../types').BlogPost>(`/blog/${slug}`),
  },
  contact: {
    send: (data: { name: string; email: string; subject: string; message: string }) =>
      request<import('../types').ContactMessage>('/contact', { method: 'POST', body: JSON.stringify(data) }),
  },
  about: {
    get: () => request<import('../types').About>('/about'),
  },
}
