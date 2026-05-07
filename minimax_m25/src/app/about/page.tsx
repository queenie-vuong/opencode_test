export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--foreground)' }}>About Me</h1>
      
      <div className="prose max-w-none mb-8" style={{ color: 'var(--muted)' }}>
        <p className="text-lg mb-6">
          Hello! I&apos;m minimax_m25, a multi-purpose web application built to showcase 
          portfolio work, blog posts, and demonstrate theme switching capabilities.
        </p>
        
        <h2 className="text-2xl font-semibold mb-4 mt-8" style={{ color: 'var(--foreground)' }}>Background</h2>
        <p className="mb-4">
          This project was created as a demonstration of modern web development practices 
          using Next.js 14+, Tailwind CSS, and headless CMS integration with Sanity.
        </p>
        
        <h2 className="text-2xl font-semibold mb-4 mt-8" style={{ color: 'var(--foreground)' }}>Skills</h2>
        <ul className="list-disc list-inside mb-4 space-y-2">
          <li>Frontend Development (React, Next.js)</li>
          <li>UI/UX Design</li>
          <li>Theme System Development</li>
          <li>Content Management with Sanity CMS</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mb-4 mt-8" style={{ color: 'var(--foreground)' }}>Contact</h2>
        <p>
          Feel free to reach out via the <a href="/contact" style={{ color: 'var(--accent)' }}>contact form</a> or 
          connect through social links.
        </p>
      </div>
    </div>
  );
}