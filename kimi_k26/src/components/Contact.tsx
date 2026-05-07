import { useState } from 'react'
import { api } from '../api/client'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    try {
      await api.contact.send(form)
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <section className="section" style={{ paddingTop: 140, minHeight: '80vh' }}>
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="ornament"><span>◆</span></div>
          <h2 style={{ marginTop: 8 }}>
            Send a <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Missive</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            We read every dispatch with care and deliberation.
          </p>
        </div>

        {status === 'sent' ? (
          <div
            className="reveal surface"
            style={{
              maxWidth: 520,
              margin: '0 auto',
              padding: '48px 40px',
              textAlign: 'center',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.6rem',
              color: 'var(--forest)',
              marginBottom: 12,
            }}>
              Missive Received
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: '0 auto' }}>
              Thank you for your correspondence. We shall respond in due course.
            </p>
          </div>
        ) : (
          <form
            className="reveal reveal-delay-1"
            onSubmit={handleSubmit}
            style={{
              maxWidth: 520,
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
              className="grid-2"
            >
              <input
                placeholder="Name"
                value={form.name}
                onChange={handleChange('name')}
                required
                style={inputStyle}
              />
              <input
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                required
                style={inputStyle}
              />
            </div>
            <input
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange('subject')}
              required
              style={inputStyle}
            />
            <textarea
              placeholder="Your message..."
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              required
              style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
            />
            {status === 'error' && (
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--burgundy)',
                textAlign: 'center',
              }}>
                {error}
              </div>
            )}
            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'sending'}
              style={{ alignSelf: 'center', marginTop: 8, opacity: status === 'sending' ? 0.6 : 1 }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Missive'}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>↑</span>
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 18px',
  background: 'var(--bg-glass)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.92rem',
  fontWeight: 400,
  outline: 'none',
  transition: 'all 0.3s ease',
}
