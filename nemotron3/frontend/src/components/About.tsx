import { useEffect } from 'react';

const About: React.FC = () => {
  useEffect(() => {
    // Add any about-specific interactions here
  }, []);

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center animate-fade-in delay-100">
            <h2 className="text-3xl md:text-4xl font-display text-foreground mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about creating digital experiences that are not only functional but also visually distinctive and engaging.
            </p>
          </div>
          
          {/* Content Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Stats */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Experience</h3>
              <div className="space-y-2">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 h-3 w-3 bg-primary rounded-full animate-pulse-subtle"></div>
                  <div>
                    <p className="font-medium text-foreground">5+ Years</p>
                    <p className="text-sm text-muted-foreground">Full-Stack Development</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 h-3 w-3 bg-primary rounded-full animate-pulse-subtle delay-100"></div>
                  <div>
                    <p className="font-medium text-foreground">150+</p>
                    <p className="text-sm text-muted-foreground">Projects Completed</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 h-3 w-3 bg-primary rounded-full animate-pulse-subtle delay-200"></div>
                  <div>
                    <p className="font-medium text-foreground">20+</p>
                    <p className="text-sm text-muted-foreground">Clients Served</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  React
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  NestJS
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  TypeScript
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  Tailwind CSS
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  Node.js
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  MongoDB
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  PostgreSQL
                </span>
                <span className="bg-muted/50 text-muted-foreground px-3 py-1 rounded text-xs font-medium">
                  AWS
                </span>
              </div>
            </div>
            
            {/* Philosophy */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Design Philosophy</h3>
              <p className="text-muted-foreground leading-relaxed">
                I believe that great design goes beyond aesthetics—it's about creating meaningful interactions that resonate with users. 
                My approach combines thoughtful typography, intentional color theory, and purposeful motion to craft experiences 
                that feel both innovative and familiar.
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                Every pixel serves a purpose, every interaction tells a story, and every experience should leave a lasting impression.
              </p>
            </div>
          </div>
          
          {/* Quote Section */}
          <blockquote className="border-l-4 border-primary/50 pl-6 py-4 italic animate-fade-in delay-300">
            <p className="text-lg text-muted-foreground">
              "The best interfaces disappear—they become extensions of our intent rather than obstacles to overcome."
            </p>
            <footer className="block text-right text-sm font-semibold text-foreground mt-4">
              — Personal Design Mantra
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default About;