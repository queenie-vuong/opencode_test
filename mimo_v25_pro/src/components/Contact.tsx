import { useState } from 'react'
import { api } from '../api/client'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.contact.send(form)
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    background: 'var(--bg-surface)',
    border: '2px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.68rem',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    marginBottom: 8,
    display: 'block',
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner" style={{ maxWidth: 640 }}>
        <div className="reveal" style={{ marginBottom: 48 }}>
          <span className="tag">Contact</span>
          <h1 style={{ marginTop: 16, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Get in <span style={{ color: 'var(--accent)' }}>Touch</span>
          </h1>
          <p style={{ fontSize: '1.05rem', marginTop: 12, maxWidth: 500 }}>
            Have a question, proposal, or just want to say hello? We would love to hear from you.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="reveal" style={{
            textAlign: 'center',
            padding: '64px 24px',
            border: '2px solid var(--accent)',
            background: 'var(--accent-dim)',
          }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--accent)',
              marginBottom: 12,
            }}>
              Message Sent
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Thank you for reaching out. We will get back to you soon.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="btn-outline"
              style={{ marginTop: 24 }}
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="reveal reveal-delay-1" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))}
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
              />
            </div>

            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
              />
            </div>

            {status === 'error' && (
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--accent)',
              }}>
                Something went wrong. Please try again.
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'sending'}
              style={{
                alignSelf: 'flex-start',
                opacity: status === 'sending' ? 0.6 : 1,
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
