import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-content" style={{ textAlign: 'center', paddingTop: '12rem' }}>
      <h1 className="not-found-title reveal">404</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', fontSize: '1.1rem', marginBottom: '2rem' }}>
        The path you seek has dissolved like ink in water.
      </p>
      <Link to="/" className="btn btn-primary reveal reveal-delay-2">Return Home</Link>
    </div>
  )
}