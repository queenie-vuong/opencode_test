import { useEffect, useState } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simulate fetching blog posts from API
    const fetchPosts = async () => {
      try {
        setTimeout(() => {
          setPosts([
            {
              id: 1,
              title: "The Art of Distinctive UI Design",
              excerpt: "Exploring how thoughtful design choices create memorable digital experiences that stand out in a crowded landscape.",
              imageUrl: "https://via.placeholder.com/600x400",
              author: "Alex Morgan",
              date: "March 15, 2024",
              readTime: "8 min read",
              tags: ["Design", "UI/UX", "Typography"],
              slug: "the-art-of-distinctive-ui-design"
            },
            {
              id: 2,
              title: "Building Scalable APIs with NestJS",
              excerpt: "Best practices for creating maintainable and performant backend services using NestJS and TypeScript.",
              imageUrl: "https://via.placeholder.com/600x400",
              author: "Alex Morgan",
              date: "February 28, 2024",
              readTime: "12 min read",
              tags: ["Backend", "NestJS", "API Design"],
              slug: "building-scalable-apis-with-nestjs"
            },
            {
              id: 3,
              title: "Color Theory for Digital Interfaces",
              excerpt: "How to use color effectively to guide user attention, convey meaning, and create visual hierarchy.",
              imageUrl: "https://via.placeholder.com/600x400",
              author: "Alex Morgan",
              date: "February 10, 2024",
              readTime: "6 min read",
              tags: ["Design", "Color Theory", "Accessibility"],
              slug: "color-theory-for-digital-interfaces"
            },
            {
              id: 4,
              title: "Motion in Web Design: When and How to Animate",
              excerpt: "Thoughtful animation techniques that enhance rather than distract from the user experience.",
              imageUrl: "https://via.placeholder.com/600x400",
              author: "Alex Morgan",
              date: "January 25, 2024",
              readTime: "10 min read",
              tags: ["Animation", "Interaction Design", "Performance"],
              slug: "motion-in-web-design"
            }
          ]);
          setLoading(false);
        }, 1200);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-12">
            <h2 className="text-3xl md:text-4xl font-display text-foreground mb-6 animate-fade-in delay-100">
              Blog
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
              Latest Insights
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Articles on design, development, and creating distinctive digital experiences.
            </p>
          </div>
          
          {/* Blog Posts Grid */}
          <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
            {posts.map(post => (
              <article key={post.id} className="group">
                <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative aspect-w-16 aspect-h-9">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 flex items-center space-x-2 bg-primary/90 backdrop-blur text-white/90 px-3 py-1 rounded text-xs font-medium">
                      {post.tags[0]}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag, index) => (
                        <span key={index} className="bg-muted/50 text-muted-foreground text-xs font-medium px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-foreground mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-5 line-clamp-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-3">
                        <span>By {post.author}</span>
                        <span className="mx-2">•</span>
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 00-2 2V8a2 2 0 012-2z" />
                          </svg>
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <a 
                        href={`/blog/${post.slug}`}
                        className="btn-primary btn-sm hover:btn-primary-hover transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Read Article
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {/* View All Button */}
          <div className="text-center animate-fade-in delay-300">
            <a 
              href="#"
              className="btn-primary hover:btn-primary-hover transition-all duration-300 transform hover:-translate-y-1"
            >
              View All Articles
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;