import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <h1 className="not-found-code">404</h1>
        <p className="not-found-text">Signal lost. Page not found.</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </section>
  )
}
