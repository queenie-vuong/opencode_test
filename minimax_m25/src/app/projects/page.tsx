import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: 'Theme Demo',
    description: 'A multi-theme web application with instant switching between Minimal, Paper, and Retro themes.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    link: '/theme',
  },
  {
    id: 2,
    title: 'Portfolio Builder',
    description: 'Modern portfolio template with Sanity CMS integration and responsive design.',
    tags: ['React', 'Sanity', 'Vercel'],
    link: '#',
  },
  {
    id: 3,
    title: 'Blog Platform',
    description: 'Full-featured blog with markdown support and headless CMS backend.',
    tags: ['Next.js', 'Sanity', 'MDX'],
    link: '/blog',
  },
];

export default function Projects() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--foreground)' }}>Projects</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Link 
            key={project.id} 
            href={project.link}
            className="block p-6 rounded-lg border hover:shadow-lg transition-all hover:-translate-y-1"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
          >
            <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>
              {project.title}
            </h3>
            <p className="mb-4" style={{ color: 'var(--muted)' }}>
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="text-xs px-2 py-1 rounded"
                  style={{ backgroundColor: 'var(--background)', color: 'var(--muted)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}