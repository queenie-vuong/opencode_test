import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { BlogPost } from '../types'

const mockPosts: Record<string, BlogPost> = {
  'the-art-of-pressing-digital-flowers': {
    id: '1',
    slug: 'the-art-of-pressing-digital-flowers',
    title: 'The Art of Pressing Digital Flowers',
    excerpt: 'On preserving the ephemeral nature of digital creations through thoughtful documentation and curation.',
    content: `In the Victorian era, pressing flowers was a way to capture beauty before it faded. Delicate petals were arranged between sheets of blotting paper, weighted down by heavy books, and left to dry in dark cupboards. Weeks later, the result was a preserved specimen—flattened, yes, but somehow more eternal than the fresh bloom that would have withered in days.

Today, we face a similar challenge with digital creations. They are even more ephemeral than flowers, existing in states of constant flux. Code is refactored, designs are iterated, entire platforms disappear overnight. How do we press these digital flowers?

The answer lies not in the technology of preservation, but in the philosophy. Just as Victorian botanical illustrators sought to capture not just the appearance but the essence of a specimen, we must document our work with care and intention.

**The Blotting Paper of Documentation**

Good documentation serves as our blotting paper. It absorbs the moisture of context, the humidity of decision-making, the dampness of trade-offs. Without it, our projects wither in memory, becoming brittle shadows of what they once were.

But documentation alone is not enough. We need the heavy books of reflection—weighing down our experiences so they flatten into wisdom. This means taking time after projects to consider what we've learned, what we'd do differently, what surprised us.

**The Dark Cupboard of Distance**

There's a reason pressed flowers were left in dark cupboards. Distance and time allow us to see our work more clearly. The immediate glow of completion fades, and we're left with the true form of what we've created.

In our rush to ship and share, we often skip this crucial step. We post screenshots immediately, write threads while the adrenaline still courses. But the best retrospective writing—the writing that truly preserves—comes after the dark cupboard of time has done its work.

**The Herbarium of Experience**

A single pressed flower is beautiful, but a herbarium—an organized collection of hundreds of specimens, each labeled with date, location, and context—becomes something more. It becomes a map of understanding, a catalog of knowledge.

Our digital work should be the same. Each project, pressed and preserved, labeled with its context and learnings, contributes to a larger understanding. Over years, this collection becomes invaluable—not just to others, but to ourselves.

The next time you complete a project, consider pressing it. Write the documentation, capture the context, and store it carefully. Years from now, you'll be grateful for the preservation.`,
    date: '2026-01-15',
    category: 'Essays',
    tags: ['philosophy', 'preservation', 'digital-gardens'],
    readTime: '8 min read',
  },
  'seasons-of-creation': {
    id: '2',
    slug: 'seasons-of-creation',
    title: 'Seasons of Creation',
    excerpt: 'Understanding the natural rhythms of creative work and learning to honor both the bloom and the dormancy.',
    content: `Spring brings explosive growth. Summer offers abundance. Autumn provides harvest. Winter demands rest.

These aren't just botanical observations—they're the natural rhythms of creative work. Yet in our always-on, hustle-focused culture, we often try to override these cycles, pushing for perpetual spring at the expense of our wellbeing.

**The Myth of Perpetual Bloom**

We look at the flowering cherry tree in April and wish it could stay that way forever. But a tree that never loses its blossoms never grows fruit. The fall of petals is not failure—it's transition.

Similarly, our creative work cannot exist in a state of perpetual bloom. The periods of apparent inactivity, the fallow times when nothing seems to be happening—these are not failures. They are the winter dormancy necessary for next year's growth.

**Reading the Signs**

Learning to read the seasons of our own creativity is one of the most valuable skills we can develop. Are we in a spring phase, full of new ideas and energy? Or are we in winter, needing rest and reflection?

The signs are there if we pay attention. Spring feels like possibility, excitement, rapid iteration. Summer is execution, refinement, the steady work of bringing ideas to fruition. Autumn brings completion, sharing, harvesting the results of our labor. Winter brings the need for rest, reflection, and preparation.

**Honoring Each Season**

Each season requires different treatment. Spring work is experimental, playful, open to possibility. Summer work is disciplined, focused, consistent. Autumn work is about completion and communication. Winter work is internal, reflective, quiet.

When we try to do winter work in spring, or spring work in winter, we struggle. The timing matters. The context matters. A seed planted in frozen ground will not grow.

**The Long View**

Understanding seasons requires taking the long view. A single week, a single month—these are too short to see the patterns. But over years, the cycles become clear. Some years are abundant. Others are sparse. Both are necessary.

As you look at your own creative practice, ask: what season am I in? And more importantly: am I honoring that season, or fighting against it?`,
    date: '2025-12-03',
    category: 'Reflections',
    tags: ['creativity', 'mindfulness', 'seasons'],
    readTime: '6 min read',
  },
  'the-language-of-leaves': {
    id: '3',
    slug: 'the-language-of-leaves',
    title: 'The Language of Leaves',
    excerpt: 'How botanical terminology can enrich our understanding of code architecture and system design.',
    content: `Botanists have spent centuries developing precise language to describe the infinite variety of plant forms. A leaf isn't just "pointy"—it's acuminate, cuspidate, or mucronate. Edges aren't "bumpy"—they're serrate, dentate, or crenate.

This precision serves a purpose. When botanists communicate, they can be exact. They can convey complex forms in single words. They can classify, compare, and understand.

What if we brought this same precision to software architecture?

**Current Limitations**

We have patterns—MVC, MVVM, microservices, monoliths. But these are broad categories, like saying a plant is a "tree." They don't capture the infinite variations within each category.

Two systems described as "microservices" can be radically different in structure, communication patterns, and data flow. Yet we lack the vocabulary to describe these differences with precision.

**Borrowing from Botany**

Consider how we might describe system architecture using botanical metaphors:

A **taproot architecture** has one central, deep service with many shallow satellite services. Contrast this with a **fibrous root system**, where many services of similar depth work together.

A **palmate data flow** spreads outward from a central point in distinct branches. A **pinnate data flow** has a central spine with smaller flows branching off at regular intervals.

**The Value of Precision**

With precise language comes precise thought. When we can name the patterns we see, we can recognize them more easily. We can discuss them more clearly. We can evaluate their appropriateness for specific contexts.

The botanist who can distinguish between a crenate and serrate leaf edge is better equipped to identify and understand plants. Similarly, the architect who can distinguish between taproot and fibrous architectures is better equipped to design effective systems.

**Growing Our Vocabulary**

This is an invitation to grow our vocabulary. The next time you design a system, consider: what kind of root structure does it have? What kind of branching pattern? What seasonal cycles does it follow?

By borrowing the precision of botanical language, we might find new clarity in our work.`,
    date: '2025-11-20',
    category: 'Technical',
    tags: ['architecture', 'patterns', 'language'],
    readTime: '12 min read',
  },
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (slug && mockPosts[slug]) {
      setPost(mockPosts[slug])
      setTimeout(() => setLoaded(true), 100)
    }
  }, [slug])

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  if (!post) {
    return (
      <section className="section" style={{ paddingTop: '140px' }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <h2>Writing Not Found</h2>
          <p style={{ marginBottom: '32px' }}>
            This specimen appears to be missing from our herbarium.
          </p>
          <Link to="/writings" className="btn-outline-ornate">
            Return to Herbarium
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner" style={{ maxWidth: '800px' }}>
        {/* Back link */}
        <div
          style={{
            marginBottom: '40px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <Link 
            to="/writings"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-heading)',
              color: 'var(--sage)',
            }}
          >
            <span>←</span>
            <span>Back to Herbarium</span>
          </Link>
        </div>

        {/* Header */}
        <div 
          className="card-paper"
          style={{
            marginBottom: '48px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            paddingBottom: '20px',
            borderBottom: '1px dashed var(--parchment-darker)',
          }}>
            <span className="tag-botanical">{post.category}</span>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.85rem',
              color: 'var(--gold)',
            }}>
              {post.readTime}
            </span>
          </div>

          <div style={{
            fontSize: '0.9rem',
            color: 'var(--sage)',
            marginBottom: '16px',
            fontFamily: 'var(--font-heading)',
          }}>
            {formatDate(post.date)}
          </div>

          <h1 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            marginBottom: '20px',
          }}>
            {post.title}
          </h1>

          <p style={{
            fontSize: '1.1rem',
            fontStyle: 'italic',
            color: 'var(--ink-light)',
          }}>
            {post.excerpt}
          </p>
        </div>

        {/* Content */}
        <article
          style={{
            fontSize: '1.1rem',
            lineHeight: 1.9,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          {post.content?.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              // Heading
              return (
                <h2 
                  key={index}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.4rem',
                    marginTop: '40px',
                    marginBottom: '20px',
                    color: 'var(--burgundy)',
                  }}
                >
                  {paragraph.replace(/\*\*/g, '')}
                </h2>
              )
            }
            return (
              <p 
                key={index}
                style={{
                  marginBottom: '24px',
                  color: 'var(--ink-light)',
                }}
              >
                {paragraph}
              </p>
            )
          })}
        </article>

        {/* Tags */}
        <div
          style={{
            marginTop: '48px',
            paddingTop: '32px',
            borderTop: '1px solid var(--parchment-darker)',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          }}
        >
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.85rem',
              color: 'var(--sage)',
            }}>
              Tags:
            </span>
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="tag-gold"
                style={{ fontSize: '0.75rem' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '48px',
            paddingTop: '32px',
            borderTop: '1px solid var(--parchment-darker)',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
          }}
        >
          <Link to="/writings" className="btn-outline-ornate">
            ← All Writings
          </Link>
          <Link to="/contact" className="btn-ornate">
            Discuss This Writing
          </Link>
        </div>
      </div>
    </section>
  )
}
