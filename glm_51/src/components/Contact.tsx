import { useState, type FormEvent } from 'react'
import { api } from '../api/client'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.contact.send(form)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="page-content narrow">
        <span className="label-tag">Contact</span>
        <h1 className="reveal">Message Sent</h1>
        <div className="alert alert-success reveal reveal-delay-1">
          Thank you for reaching out. We will respond as soon as possible.
        </div>
        <button className="btn btn-outline reveal reveal-delay-2" onClick={() => setStatus('idle')}>
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <div className="page-content narrow">
      <span className="label-tag">Contact</span>
      <h1 className="reveal">Get in Touch</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', marginBottom: '2rem' }}>
        Have questions about GLM-5.1, partnership inquiries, or just want to connect? Send us a message.
      </p>

      {status === 'error' && (
        <div className="alert alert-error">Something went wrong. Please try again.</div>
      )}

      <form onSubmit={handleSubmit} className="contact-form reveal reveal-delay-2">
        <div className="form-group">
          <label className="form-label" htmlFor="name">Name</label>
          <input id="name" className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject</label>
          <input id="subject" className="form-input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="message">Message</label>
          <textarea id="message" className="form-textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        </div>

        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}