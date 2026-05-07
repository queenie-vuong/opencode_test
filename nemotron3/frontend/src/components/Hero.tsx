import { useEffect } from 'react';

const Hero: React.FC = () => {
  useEffect(() => {
    // Add any hero-specific interactions here
  }, []);

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 pt-20 pb-14">
      {/* Layered Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 animate-pulse-subtle"></div>
        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22><path d=%22M30 0 L0 30 L30 60 L60 30 Z%22 fill=%22none%22 stroke=%22rgba(255,255,255,0.05)%22 stroke-width=%221%22/%22></svg>')"></div>
      </div>

      <div className="relative z-10 text-center space-y-8">
        {/* Animated Typography */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-foreground tracking-tighter mb-4 inline-block">
          <span className="animate-fade-in delay-100">I'm a</span><br />
          <span className="animate-fade-in delay-200">Full-Stack Developer</span><br />
          <span className="animate-fade-in delay-300">Building Modern Web Experiences</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl animate-fade-in delay-400">
          Creating distinctive digital experiences that blend innovative design with robust technology. 
          Specializing in React, NestJS, and crafting interfaces that prioritize both beauty and functionality.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in delay-500">
          <a href="#projects" className="btn-primary hover:btn-primary-hover transition-all duration-300 transform hover:-translate-y-1">
            Explore My Work
          </a>
          <a href="#contact" className="btn-secondary hover:btn-secondary-hover transition-all duration-300 transform hover:-translate-y-1">
            Get In Touch
          </a>
        </div>
        
        {/* Floating decorative element */}
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-primary/5 rounded-full animate-float"></div>
      </div>
    </section>
  );
};

export default Hero;