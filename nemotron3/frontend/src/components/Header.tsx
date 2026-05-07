import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex-shrink-0">
            <NavLink to="/" end className="flex items-center space-x-3">
              <span className="text-xl font-bold text-foreground">Nemotron3</span>
            </NavLink>
          </div>
          <nav className="hidden md:flex space-x-6">
            <NavLink to="/" end className={({ isActive }) => `
              text-sm font-medium text-muted-foreground hover:text-foreground transition-colors
              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `
              text-sm font-medium text-muted-foreground hover:text-foreground transition-colors
              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              About
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => `
              text-sm font-medium text-muted-foreground hover:text-foreground transition-colors
              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              Projects
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => `
              text-sm font-medium text-muted-foreground hover:text-foreground transition-colors
              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              Blog
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `
              text-sm font-medium text-muted-foreground hover:text-foreground transition-colors
              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              Contact
            </NavLink>
          </nav>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;