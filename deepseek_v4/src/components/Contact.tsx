export default function Contact() {
  return (
    <section className="section" id="contact" style={{ minHeight: '80vh' }}>
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="tag">/// TRANSMISSION</span>
          <h2>
            Send a<br />
            <span style={{ color: 'var(--gold)' }}>Signal</span>
          </h2>
          <p style={{
            margin: '0 auto',
            color: 'var(--text-dim)',
            fontFamily: "'STIX Two Text', serif",
            fontStyle: 'italic',
            fontSize: '1rem',
          }}>
            Reach the depths. We read every message.
          </p>
        </div>

        <form
          className="reveal reveal-delay-1"
          style={{
            maxWidth: 520,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <input
              placeholder="Name"
              style={inputStyle}
            />
            <input
              placeholder="Email"
              type="email"
              style={inputStyle}
            />
          </div>
          <input
            placeholder="Subject"
            style={inputStyle}
          />
          <textarea
            placeholder="Your message..."
            rows={5}
            style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
          />
          <button
            type="submit"
            className="btn-glow"
            style={{ alignSelf: 'center', marginTop: 8 }}
          >
            Transmit
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}>↑</span>
          </button>
        </form>
      </div>

      <footer style={{
        width: '100%',
        textAlign: 'center',
        padding: '40px 24px',
        borderTop: '1px solid var(--glass-border)',
        marginTop: 'auto',
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
        }}>
          DeepSeek V4 // Descend into intelligence // {new Date().getFullYear()}
        </div>
      </footer>
    </section>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 18px',
  background: 'var(--glass)',
  border: '1px solid var(--glass-border)',
  borderRadius: 'var(--radius)',
  color: 'var(--text)',
  fontFamily: "'Outfit', sans-serif",
  fontSize: '0.9rem',
  fontWeight: 300,
  outline: 'none',
  transition: 'all 0.3s ease',
}
