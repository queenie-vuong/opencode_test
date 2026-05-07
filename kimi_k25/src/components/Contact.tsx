import { useState, useEffect } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span className="tag-botanical">Correspondence</span>
          <h1 style={{ marginTop: '20px', marginBottom: '16px' }}>
            Send a <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Letter</span>
          </h1>
          <p style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '1.05rem',
          }}>
            Like the naturalists of old who exchanged specimens and observations 
            across continents, I welcome your correspondence.
          </p>
        </div>

        {submitted ? (
          <div 
            className="card-paper"
            style={{
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
              padding: '48px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div style={{
              fontSize: '3rem',
              marginBottom: '24px',
            }}>
              ✉️
            </div>
            <h2 style={{ marginBottom: '16px' }}>
              Letter Dispatched
            </h2>
            <p style={{ marginBottom: '32px' }}>
              Thank you for your correspondence. Like a message sent by post, 
              it will find its way to me, and I shall respond in kind.
            </p>
            <button 
              onClick={() => {
                setSubmitted(false)
                setFormData({ name: '', email: '', subject: '', message: '' })
              }}
              className="btn-outline-ornate"
            >
              Send Another Letter
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: '64px',
            maxWidth: '1100px',
            margin: '0 auto',
          }}>
            {/* Left Column - Contact Info */}
            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
            }}>
              <div style={{
                padding: '32px',
                background: 'var(--parchment-dark)',
                borderRadius: '8px',
                marginBottom: '32px',
              }}>
                <h3 style={{
                  fontSize: '1.1rem',
                  marginBottom: '20px',
                  color: 'var(--forest)',
                }}>
                  Return Address
                </h3>
                
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}>
                  <div>
                    <span style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--sage)',
                      marginBottom: '4px',
                      fontFamily: 'var(--font-heading)',
                    }}>
                      The Digital Conservatory
                    </span>
                    <span style={{
                      fontSize: '0.95rem',
                      color: 'var(--forest)',
                    }}>
                      kimi k25
                    </span>
                  </div>
                  
                  <div>
                    <span style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--sage)',
                      marginBottom: '4px',
                      fontFamily: 'var(--font-heading)',
                    }}>
                      Electronic Post
                    </span>
                    <span style={{
                      fontSize: '0.95rem',
                      color: 'var(--forest)',
                    }}>
                      conservatory@example.com
                    </span>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '24px',
                border: '1px dashed var(--parchment-darker)',
                borderRadius: '8px',
              }}>
                <p style={{
                  fontSize: '0.9rem',
                  fontStyle: 'italic',
                  color: 'var(--sage)',
                  lineHeight: 1.7,
                }}>
                  "The best time to plant a tree was twenty years ago. The second 
                  best time is now."
                </p>
                <p style={{
                  fontSize: '0.8rem',
                  color: 'var(--forest)',
                  marginTop: '12px',
                }}>
                  — Chinese Proverb
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
            }}>
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}>
                  {/* Name & Email Row */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                  }}>
                    <div>
                      <label 
                        htmlFor="name"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.85rem',
                          color: 'var(--forest)',
                          marginBottom: '8px',
                        }}
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '1rem',
                          background: 'var(--parchment)',
                          border: '1.5px solid var(--parchment-darker)',
                          borderRadius: '6px',
                          color: 'var(--forest)',
                          transition: 'border-color 0.3s ease',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--parchment-darker)'}
                      />
                    </div>

                    <div>
                      <label 
                        htmlFor="email"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.85rem',
                          color: 'var(--forest)',
                          marginBottom: '8px',
                        }}
                      >
                        Your Address (Email)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '1rem',
                          background: 'var(--parchment)',
                          border: '1.5px solid var(--parchment-darker)',
                          borderRadius: '6px',
                          color: 'var(--forest)',
                          transition: 'border-color 0.3s ease',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--parchment-darker)'}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label 
                      htmlFor="subject"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.85rem',
                        color: 'var(--forest)',
                        marginBottom: '8px',
                      }}
                    >
                      Regarding
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '1rem',
                        background: 'var(--parchment)',
                        border: '1.5px solid var(--parchment-darker)',
                        borderRadius: '6px',
                        color: 'var(--forest)',
                        cursor: 'pointer',
                        transition: 'border-color 0.3s ease',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%232d4a3e' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 18px center',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--parchment-darker)'}
                    >
                      <option value="">Select a matter...</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="inquiry">General Inquiry</option>
                      <option value="project">Regarding a Specimen</option>
                      <option value="writing">About a Writing</option>
                      <option value="other">Other Matters</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label 
                      htmlFor="message"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.85rem',
                        color: 'var(--forest)',
                        marginBottom: '8px',
                      }}
                    >
                      Your Letter
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={8}
                      placeholder="Dear Naturalist..."
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '1rem',
                        lineHeight: 1.7,
                        background: 'var(--parchment)',
                        border: '1.5px solid var(--parchment-darker)',
                        borderRadius: '6px',
                        color: 'var(--forest)',
                        resize: 'vertical',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--parchment-darker)'}
                    />
                  </div>

                  {/* Submit */}
                  <div style={{ marginTop: '8px' }}>
                    <button 
                      type="submit"
                      className="btn-ornate"
                      style={{ width: '100%' }}
                    >
                      <span>Dispatch Letter</span>
                      <span>✉</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
