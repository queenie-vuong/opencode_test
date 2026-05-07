import { useState } from 'react'
import { api } from '../api/client'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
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

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner" style={{ maxWidth: 680 }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="tag">// CONNECT</span>
          <h2 style={{ marginTop: 16 }}>
            Get In <span style={{ color: 'var(--neon-cyan)' }}>Touch</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            Open for research collaborations, model partnerships, and interesting problems.
          </p>
        </div>

        <div style={{ animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both' }}>
          {status === 'success' ? (
            <div style={{
              textAlign: 'center',
              padding: '48px 32px',
              background: 'var(--neon-green-dim)',
              border: '1px solid rgba(158, 206, 106, 0.2)',
              borderRadius: 'var(--radius-lg)',
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.1rem',
                fontWeight: 700,
                color: 'var(--neon-green)',
                marginBottom: 8,
              }}>
                // TRANSMISSION_SUCCESS
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Message received. Will respond within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="terminal-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div className="terminal-bar">
                  <div className="terminal-dot red" />
                  <div className="terminal-dot amber" />
                  <div className="terminal-dot green" />
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    marginLeft: 8,
                  }}>
                    contact_form.tsx
                  </span>
                </div>
                <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      display: 'block',
                      marginBottom: 8,
                    }}>
                      name:
                    </label>
                    <input
                      type="text"
                      className="cyber-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ada Lovelace"
                      required
                    />
                  </div>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      display: 'block',
                      marginBottom: 8,
                    }}>
                      email:
                    </label>
                    <input
                      type="email"
                      className="cyber-input"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ada@analytical-engine.io"
                      required
                    />
                  </div>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      display: 'block',
                      marginBottom: 8,
                    }}>
                      subject:
                    </label>
                    <input
                      type="text"
                      className="cyber-input"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Research Collaboration"
                      required
                    />
                  </div>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      display: 'block',
                      marginBottom: 8,
                    }}>
                      message:
                    </label>
                    <textarea
                      className="cyber-textarea"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your project or inquiry..."
                      required
                    />
                  </div>
                  {status === 'error' && (
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      color: 'var(--neon-red)',
                      padding: '12px 16px',
                      background: 'var(--neon-red-dim)',
                      border: '1px solid rgba(247,118,142,0.15)',
                      borderRadius: 'var(--radius)',
                    }}>
                      // ERROR: TRANSMISSION_FAILED — Please try again.
                    </div>
                  )}
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={status === 'sending'}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    {status === 'sending' ? (
                      <>// SENDING<span className="typewriter-cursor" /></>
                    ) : (
                      <>./send_message<span style={{ opacity: 0.7 }}> →</span></>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}