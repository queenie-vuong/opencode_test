import { Link } from 'react-router-dom'

const links = [
  { label: 'Projects', path: '/projects' },
  { label: 'Journal', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-symbol">Q</span>
          <span className="footer-tagline">Qwen 36 Plus — Engineered Intelligence</span>
        </div>
        <nav className="footer-nav">
          {links.map(link => (
            <Link key={link.path} to={link.path}>{link.label}</Link>
          ))}
        </nav>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Qwen 36 Plus</p>
      </div>
    </footer>
  )
}
