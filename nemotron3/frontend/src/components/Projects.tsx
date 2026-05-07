import { useEffect, useState } from 'react';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching projects from API
    const fetchProjects = async () => {
      try {
        // In a real app, this would be an API call to /api/projects
        // For now, we'll use mock data
        setTimeout(() => {
          setProjects([
            {
              id: 1,
              title: "Nebula Dashboard",
              description: "A comprehensive analytics dashboard built with React and NestJS featuring real-time data visualization.",
              imageUrl: "https://via.placeholder.com/400x300",
              technologies: ["React", "NestJS", "TypeScript", "Chart.js", "WebSocket"],
              githubUrl: "#",
              liveUrl: "#"
            },
            {
              id: 2,
              title: "Echo Blog Platform",
              description: "A modern blogging platform with markdown support, SEO optimization, and a clean administrative interface.",
              imageUrl: "https://via.placeholder.com/400x300",
              technologies: ["React", "NestJS", "MongoDB", "Markdown", "Elasticsearch"],
              githubUrl: "#",
              liveUrl: "#"
            },
            {
              id: 3,
              title: "Voyager Travel App",
              description: "A travel booking application with interactive maps, payment integration, and personalized recommendations.",
              imageUrl: "https://via.placeholder.com/400x300",
              technologies: ["React Native", "Node.js", "PostgreSQL", "Mapbox", "Stripe"],
              githubUrl: "#",
              liveUrl: "#"
            },
            {
              id: 4,
              title: "Forge Admin Template",
              description: "A premium admin template with modular components, dark/light themes, and extensive customization options.",
              imageUrl: "https://via.placeholder.com/400x300",
              technologies: ["Vue 3", "Nuxt 3", "Tailwind CSS", "Pinia", "Framer Motion"],
              githubUrl: "#",
              liveUrl: "#"
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-12">
            <h2 className="text-3xl md:text-4xl font-display text-foreground mb-6 animate-fade-in delay-100">
              Projects
            </h2>
            <div className="flex justify-center space-x-4">
              <div className="h-3 w-3 bg-primary rounded-full animate-pulse"></div>
              <div className="h-3 w-3 bg-primary/50 rounded-full animate-pulse delay-100"></div>
              <div className="h-3 w-3 bg-primary/50 rounded-full animate-pulse delay-200"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center animate-fade-in delay-100">
            <h2 className="text-3xl md:text-4xl font-display text-foreground mb-6">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of my recent work showcasing full-stack expertise and attention to detail.
            </p>
          </div>
          
          {/* Projects Grid */}
          <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map(project => (
              <div key={project.id} className="group">
                {/* Project Card */}
                <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative aspect-w-16 aspect-h-9">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/40"></div>
                    {/* Tech Tags */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span key={index} className="bg-primary/20 text-primary text-xs font-medium px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-5 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0a2 2 0 012 2v1m0 0H6a2 2 0 01-2-2v-1a2 2 0 00-2-2H2a2 2 0 00-2 2v2a2 2 0 002 2h2zm10 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
                          </svg>
                          GitHub
                        </a>
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-muted-foreground hover:text-accent transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6a2 2 0 012 2v9a2 2 0 01-2 2h-5l-5 5-5-5H5a2 2 0 01-2-2V6a2 2 0 012-2h6l1 1V4z" />
                          </svg>
                          Live Demo
                        </a>
                      </div>
                      <span className="text-xs text-muted-foreground">Updated: {new Date(project.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Button */}
          <div className="text-center animate-fade-in delay-300">
            <a 
              href="#"
              className="btn-primary hover:btn-primary-hover transition-all duration-300 transform hover:-translate-y-1"
            >
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;