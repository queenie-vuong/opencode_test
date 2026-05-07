import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { BlogPost } from '../types'

const mockPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'the-art-of-pressing-digital-flowers',
    title: 'The Art of Pressing Digital Flowers',
    excerpt: 'On preserving the ephemeral nature of digital creations through thoughtful documentation and curation.',
    content: 'In the Victorian era, pressing flowers was a way to capture beauty before it faded. Today, we face a similar challenge with digital creations—they are even more ephemeral, existing in states of constant flux. This essay explores how we might apply the patience and care of botanical preservation to our digital work.',
    date: '2026-01-15',
    category: 'Essays',
    tags: ['philosophy', 'preservation', 'digital-gardens'],
    readTime: '8 min read',
  },
  {
    id: '2',
    slug: 'seasons-of-creation',
    title: 'Seasons of Creation',
    excerpt: 'Understanding the natural rhythms of creative work and learning to honor both the bloom and the dormancy.',
    content: 'Just as plants follow seasons—spring growth, summer bloom, autumn harvest, winter rest—so too do our creative cycles. In a culture obsessed with perpetual productivity, we often forget that dormancy is not death, but preparation.',
    date: '2025-12-03',
    category: 'Reflections',
    tags: ['creativity', 'mindfulness', 'seasons'],
    readTime: '6 min read',
  },
  {
    id: '3',
    slug: 'the-language-of-leaves',
    title: 'The Language of Leaves',
    excerpt: 'How botanical terminology can enrich our understanding of code architecture and system design.',
    content: 'Botanists have spent centuries developing precise language to describe the infinite variety of plant forms. Perhaps we can borrow from their lexicon to better describe the structures we build in code.',
    date: '2025-11-20',
    category: 'Technical',
    tags: ['architecture', 'patterns', 'language'],
    readTime: '12 min read',
  },
  {
    id: '4',
    slug: 'cultivating-patience',
    title: 'Cultivating Patience',
    excerpt: 'Lessons from slow-growing plants about the value of incremental progress in software development.',
    content: 'A sequoia takes centuries to reach its full height. A bonsai requires decades of careful tending. In our world of rapid deployment and instant updates, what might we learn from those who measure progress in years rather than sprints?',
    date: '2025-10-08',
    category: 'Reflections',
    tags: ['patience', 'growth', 'development'],
    readTime: '7 min read',
  },
  {
    id: '5',
    slug: 'roots-and-routes',
    title: 'Roots and Routes',
    excerpt: 'Exploring the tension between deep expertise and broad exploration in a creative practice.',
    content: 'A tree must grow deep roots to stand tall, yet it also reaches outward, exploring space. Similarly, we must balance the depth of expertise with the breadth of curiosity. This essay examines how to cultivate both.',
    date: '2025-09-15',
    category: 'Essays',
    tags: ['learning', 'mastery', 'exploration'],
    readTime: '9 min read',
  },
  {
    id: '6',
    slug: 'the-compost-heap',
    title: 'The Compost Heap',
    excerpt: 'On the value of failed projects and discarded ideas as nourishment for future growth.',
    content: 'Nothing is truly wasted in a garden. Dead leaves fall, decompose, and feed new growth. Our abandoned projects and failed experiments serve a similar purpose—they are the compost from which better work grows.',
    date: '2025-08-22',
    category: 'Reflections',
    tags: ['failure', 'growth', 'creativity'],
    readTime: '5 min read',
  },
]

export default function Blog() {
  const [posts] = useState<BlogPost[]>(mockPosts)
  const [filter, setFilter] = useState<string>('all')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const categories = ['all', ...Array.from(new Set(posts.map(p => p.category)))]
  
  const filteredPosts = filter === 'all' 
    ? posts 
    : posts.filter(p => p.category === filter)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner">
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span className="tag-botanical">The Herbarium</span>
          <h1 style={{ marginTop: '20px', marginBottom: '16px' }}>
            Pressed <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Writings</span>
          </h1>
          <p style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '1.05rem',
          }}>
            A collection of thoughts, carefully preserved and catalogued like 
            specimens in a naturalist's journal.
          </p>
        </div>

        {/* Filter */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '48px',
            flexWrap: 'wrap',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              style={{
                padding: '10px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                background: filter === category ? 'var(--forest)' : 'transparent',
                color: filter === category ? 'var(--parchment)' : 'var(--forest)',
                border: '1.5px solid var(--forest)',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize',
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="grid-writings">
          {filteredPosts.map((post, index) => (
            <Link
              key={post.id}
              to={`/writings/${post.slug}`}
              style={{
                textDecoration: 'none',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${(index % 3) * 0.1 + 0.2}s`,
              }}
            >
              <div className="card-paper" style={{ height: '100%' }}>
                {/* Specimen Label Style */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                  paddingBottom: '16px',
                  borderBottom: '1px dashed var(--parchment-darker)',
                }}>
                  <span className="caption">{post.category}</span>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    color: 'var(--gold)',
                  }}>
                    {post.readTime}
                  </span>
                </div>

                {/* Date */}
                <div style={{
                  fontSize: '0.8rem',
                  color: 'var(--sage)',
                  marginBottom: '12px',
                  fontFamily: 'var(--font-heading)',
                }}>
                  {formatDate(post.date)}
                </div>

                {/* Title */}
                <h3 style={{
                  marginBottom: '12px',
                  color: 'var(--forest)',
                  fontSize: '1.3rem',
                  lineHeight: 1.3,
                }}>
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: '20px',
                  color: 'var(--ink-light)',
                }}>
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div style={{
                  display: 'flex',
                  gap: '6px',
                  flexWrap: 'wrap',
                }}>
                  {post.tags.map((tag) => (
                    <span 
                      key={tag} 
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--sage)',
                        fontFamily: 'var(--font-heading)',
                        fontStyle: 'italic',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filteredPosts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--sage)', fontStyle: 'italic' }}>
              No writings found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
