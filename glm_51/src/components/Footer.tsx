import { Link } from 'react-router-dom'

const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        GLM<span className="logo-accent">-5.1</span> &middot; Intelligence in Bloom
      </div>
      <div className="footer-links">
        {LINKS.map((link) => (
          <Link key={link.path} to={link.path}>{link.label}</Link>
        ))}
      </div>
    </footer>
  )
}