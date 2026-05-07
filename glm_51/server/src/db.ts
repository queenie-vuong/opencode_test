import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '..', 'data.db')

const db = new Database(dbPath)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    content TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    technologies TEXT DEFAULT '[]',
    github_url TEXT DEFAULT '',
    live_url TEXT DEFAULT '',
    featured INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt TEXT DEFAULT '',
    content TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    tags TEXT DEFAULT '[]',
    author TEXT DEFAULT 'GLM Team',
    read_time TEXT DEFAULT '5 min',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS about (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    bio TEXT DEFAULT '',
    skills TEXT DEFAULT '[]',
    experience TEXT DEFAULT '',
    updated_at TEXT DEFAULT (datetime('now'))
  );
`)

const projectCount = (db.prepare('SELECT COUNT(*) as total FROM projects').get() as { total: number }).total
if (projectCount === 0) {
  const insertProject = db.prepare(`
    INSERT INTO projects (title, slug, description, content, image_url, technologies, github_url, live_url, featured)
    VALUES (@title, @slug, @description, @content, @image_url, @technologies, @github_url, @live_url, @featured)
  `)

  const projects = [
    {
      title: 'Oracle Lens',
      slug: 'oracle-lens',
      description: 'Multimodal reasoning engine that synthesizes vision, language, and code understanding into a unified inference pipeline.',
      content: '## The Vision\n\nOracle Lens represents a paradigm shift in multimodal AI. By unifying vision, language, and code understanding under a single architecture, it eliminates the need for separate models and the information loss that comes with transferring between them.\n\n## Architecture\n\nBuilt on GLM-5.1\'s Mixture of Experts backbone, Oracle Lens activates specialized vision-language pathways dynamically. The system routes visual features through expert modules that have been trained on over 2 billion image-text pairs.\n\n## Performance\n\nOn the MM-Bench benchmark, Oracle Lens achieves 89.4% accuracy, surpassing previous SOTA by 4.2 points. The model processes up to 16 high-resolution images simultaneously within a single context window.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'MoE', 'Vision Transformer', 'Multimodal', 'CUDA']),
      github_url: 'https://github.com/zhipuai/oracle-lens',
      live_url: 'https://oracle-lens.demo.zhipu.ai',
      featured: 1,
    },
    {
      title: 'Silk Road',
      slug: 'silk-road',
      description: 'Cross-lingual translation platform enabling real-time communication across 97+ languages with cultural context preservation.',
      content: '## Bridging Worlds\n\nSilk Road is not just a translation tool — it is a cultural bridge. Built on GLM-5.1\'s extensive multilingual training, it understands idioms, cultural references, and tone in ways that literal translation cannot capture.\n\n## Technical Foundation\n\nThe system leverages GLM-5.1\'s 256K context window to maintain long-document coherence across languages. Custom alignment layers map semantic spaces across linguistic boundaries, ensuring meaning is preserved even when literal equivalents don\'t exist.\n\n## Use Cases\n\nFrom international business negotiations to literary translation, Silk Road adapts its register and style based on context. Legal documents receive formal, precise treatment while creative writing preserves voice and rhythm.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'NLP', 'Translation', 'Alignment', 'RLHF']),
      github_url: 'https://github.com/zhipuai/silk-road',
      live_url: '',
      featured: 1,
    },
    {
      title: 'Lotus Code',
      slug: 'lotus-code',
      description: 'AI-powered code generation and review assistant that understands architecture patterns, not just syntax.',
      content: '## Beyond Autocomplete\n\nLotus Code goes beyond line-by-line completion. It understands project architecture, design patterns, and team conventions. When you ask it to add a feature, it considers the entire codebase context.\n\n## Architecture-Aware\n\nUsing GLM-5.1\'s extended context, Lotus Code maintains awareness of your project structure across files. It suggests changes that are consistent with existing patterns, naming conventions, and architectural decisions.\n\n## Review Intelligence\n\nIn code review mode, Lotus Code identifies not just bugs and style issues, but architectural drift — cases where new code subtly diverges from established patterns. It suggests refactors that bring code back into alignment.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'Code Generation', 'AST', 'Architecture', 'RAG']),
      github_url: 'https://github.com/zhipuai/lotus-code',
      live_url: 'https://lotus-code.demo.zhipu.ai',
      featured: 1,
    },
    {
      title: 'Shadow Graph',
      slug: 'shadow-graph',
      description: 'Knowledge graph extraction engine that constructs structured semantic networks from unstructured documents.',
      content: '## From Text to Knowledge\n\nShadow Graph ingests unstructured documents — research papers, legal contracts, medical records — and constructs rich, queryable knowledge graphs. Each entity and relationship is grounded in evidence with source attribution.\n\n## Extraction Pipeline\n\nThe pipeline runs in three stages: entity recognition using GLM-5.1\'s NER capabilities, relationship extraction via structured prompting, and graph validation through self-consistency checks. The result is a clean, deduplicated graph ready for downstream applications.\n\n## Applications\n\nEnterprise search, automated literature reviews, compliance monitoring, and knowledge management systems all benefit from structured knowledge graphs that stay synchronized with source documents.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'Knowledge Graphs', 'NER', 'Pipeline', 'RAG']),
      github_url: 'https://github.com/zhipuai/shadow-graph',
      live_url: '',
      featured: 0,
    },
    {
      title: 'Dragon Forge',
      slug: 'dragon-forge',
      description: 'Creative content factory for marketing teams — generating campaigns, copy, and visual concepts at scale.',
      content: '## Creativity at Scale\n\nDragon Forge empowers marketing teams to produce high-quality, brand-consistent content at unprecedented scale. From social media campaigns to long-form thought leadership, it adapts tone, style, and messaging to your brand voice.\n\n## Brand Intelligence\n\nFeed Dragon Forge your brand guidelines, past campaigns, and style documents. It learns your voice — not just vocabulary and syntax, but rhythm, persuasion patterns, and emotional registers.\n\n## Multimodal Output\n\nDragon Forge doesn\'t just write text. It generates visual concepts, suggests design directions, and creates cohesive campaigns where copy and visuals reinforce each other.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'Content Generation', 'Brand Voice', 'Multimodal', 'Pipeline']),
      github_url: 'https://github.com/zhipuai/dragon-forge',
      live_url: '',
      featured: 0,
    },
    {
      title: 'Celestial Scribe',
      slug: 'celestial-scribe',
      description: 'Long-form writing assistant for novelists and researchers, maintaining coherence across hundreds of pages.',
      content: '## The Marathon Writer\n\nCelestial Scribe is built for the long haul. While most AI writing assistants lose thread after a few pages, Celestial Scribe maintains character arcs, plot threads, and thematic coherence across entire novels.\n\n## Context is Everything\n\nPowered by GLM-5.1\'s 256K token context window, Celestial Scribe can hold an entire book in working memory. It remembers that the protagonist\'s fear of water was established in chapter 3, and weaves it into the climax in chapter 28.\n\n## Research Companion\n\nFor academic and technical writers, Celestial Scribe manages citations, tracks argument structures, and ensures consistency across long documents. It is a research partner that never forgets a source.',
      image_url: '',
      technologies: JSON.stringify(['GLM-5.1', 'Long Context', 'Creative Writing', 'Research', 'RAG']),
      github_url: 'https://github.com/zhipuai/celestial-scribe',
      live_url: 'https://celestial-scribe.demo.zhipu.ai',
      featured: 0,
    },
  ]

  for (const project of projects) {
    insertProject.run(project)
  }

  const insertBlog = db.prepare(`
    INSERT INTO blog_posts (title, slug, excerpt, content, image_url, tags, author, read_time)
    VALUES (@title, @slug, @excerpt, @content, @image_url, @tags, @author, @read_time)
  `)

  const posts = [
    {
      title: 'Mixture of Experts: Why Sparse Activation Matters',
      slug: 'moe-sparse-activation',
      excerpt: 'Exploring how GLM-5.1\'s MoE architecture achieves 1.2T parameter capacity while keeping inference cost manageable through intelligent expert routing.',
      content: '## The Scale Problem\n\nAs language models grow past hundreds of billions of parameters, a fundamental tension emerges: we want models that know everything, but we cannot afford to activate everything for every token.\n\nMixture of Experts (MoE) resolves this tension elegantly. Instead of a single monolithic network, the model contains multiple specialized expert networks. For each input token, a gating mechanism selects only the most relevant experts — typically 2 to 4 out of dozens.\n\n## How GLM-5.1 Does It\n\nGLM-5.1 uses a 64-expert configuration with top-2 routing. This means for any given token, only about 28B parameters are active — a fraction of the full 1.2T. The result is inference speed comparable to a 30B dense model with knowledge breadth approaching a trillion parameters.\n\n## The Routing Challenge\n\nThe hardest part of MoE is load balancing. Without intervention, most tokens route to the same few "popular" experts, while others sit idle. GLM-5.1 uses an auxiliary load-balancing loss combined with expert capacity limits to ensure even utilization.\n\n## What This Means for Developers\n\nFor API consumers, MoE means you get trillion-parameter intelligence at billion-parameter cost. Latency is predictable, throughput is high, and you never pay for neural pathways that aren\'t contributing to your specific query.',
      image_url: '',
      tags: JSON.stringify(['Architecture', 'MoE', 'Deep Learning', 'Performance']),
      author: 'GLM Research Team',
      read_time: '8 min',
    },
    {
      title: 'RLHF in Practice: Teaching Models What Humans Actually Want',
      slug: 'rlhf-in-practice',
      excerpt: 'A deep dive into how reinforcement learning from human feedback shapes GLM-5.1\'s behavior, making it helpful, harmless, and honest.',
      content: '## Beyond Next-Token Prediction\n\nPre-training teaches a model to predict text. But prediction is not the same as being helpful. A model that perfectly predicts internet text might generate toxic content, provide dangerous instructions, or simply miss what the user actually asked for.\n\nReinforcement Learning from Human Feedback (RLHF) bridges this gap. By learning from human preferences, the model develops an internal compass that aligns its outputs with what people genuinely want.\n\n## The Three Stages\n\n**Stage 1: Supervised Fine-Tuning.** Human demonstrators write ideal responses to a diverse set of prompts. The model learns from these exemplars, developing a baseline of helpful behavior.\n\n**Stage 2: Reward Modeling.** Human annotators compare pairs of model outputs, choosing which is better. These comparisons train a separate reward model that learns to predict human preferences.\n\n**Stage 3: Policy Optimization.** Using PPO (Proximal Policy Optimization), the language model is fine-tuned to maximize the reward model\'s scores. The result is a model that not only generates fluent text, but generates text that humans actually prefer.\n\n## What Makes GLM-5.1 Different\n\nGLM-5.1 incorporates constitutional AI principles alongside traditional RLHF. The model learns not just from binary preferences but from principled guidelines about helpfulness, harmlessness, and honesty. This multi-objective approach reduces reward hacking and produces more robust behavior.',
      image_url: '',
      tags: JSON.stringify(['RLHF', 'AI Safety', 'Training', 'Alignment']),
      author: 'Dr. Wei Zhang',
      read_time: '11 min',
    },
    {
      title: 'Building Multimodal Applications with GLM-5.1',
      slug: 'building-multimodal-apps',
      excerpt: 'A practical guide to leveraging GLM-5.1\'s vision and language capabilities to build applications that see, understand, and create.',
      content: '## The Multimodal Promise\n\nFor decades, AI systems treated text and images as separate worlds. Language models processed text; vision models processed images. Real intelligence, however, operates across modalities simultaneously.\n\nGLM-5.1 breaks this separation. Its unified architecture processes images and text within the same attention layers, enabling genuine cross-modal reasoning.\n\n## Getting Started\n\nThe GLM-5.1 API accepts both text and image inputs. Images are encoded as visual tokens that interleave with text tokens in the context window. This means you can ask questions about images, describe visual content, or generate text that references visual elements.\n\n## Use Case: Document Understanding\n\nUpload a scanned document as an image along with your query. GLM-5.1 can read the text, understand the layout, extract tables, and summarize the content — all in a single API call.\n\n## Use Case: Visual Q&A\n\nPresent a complex diagram or chart and ask specific questions. GLM-5.1 identifies relevant regions, reads labels, and synthesizes answers that combine visual and textual understanding.\n\n## Best Practices\n\nProvide high-resolution images when possible. Include clear instructions about what you want the model to focus on. Use the system prompt to set the expected output format. And remember — the 256K context window means you can include multiple images in a single conversation.',
      image_url: '',
      tags: JSON.stringify(['Multimodal', 'Tutorial', 'API', 'Vision']),
      author: 'GLM Developer Relations',
      read_time: '7 min',
    },
  ]

  for (const post of posts) {
    insertBlog.run(post)
  }

  const insertAbout = db.prepare(`
    INSERT INTO about (title, bio, skills, experience)
    VALUES (@title, @bio, @skills, @experience)
  `)

  insertAbout.run({
    title: 'GLM-5.1',
    bio: 'GLM-5.1 is Zhipu AI\'s most advanced language model, built on a Mixture of Experts architecture with 1.2 trillion total parameters and approximately 28 billion active parameters per inference. It understands and generates content across 97+ languages, processes up to 256K tokens of context, and reasons across text, code, and visual modalities.\n\nDesigned from the ground up for practical deployment, GLM-5.1 combines cutting-edge capabilities with production-grade reliability. Its MoE backbone means you get the knowledge breadth of a trillion-parameter model with the inference efficiency of one twenty times smaller — making advanced AI accessible, scalable, and cost-effective.\n\nWhether you\'re building intelligent assistants, creative tools, research platforms, or enterprise solutions, GLM-5.1 provides the foundation for applications that think, understand, and create at a level previously impossible outside research labs.',
    skills: JSON.stringify([
      'Multimodal Reasoning',
      'Natural Language Understanding',
      'Code Generation',
      'Computer Vision',
      'Reinforcement Learning from Human Feedback',
      'Mixture of Experts',
      'Long-Context Understanding',
      'Cross-Lingual Transfer',
      'Knowledge Graphs',
      'Creative Generation',
    ]),
    experience: 'Developed by Zhipu AI, one of China\'s leading AI research organizations. GLM-5.1 represents the culmination of years of research in efficient transformer architectures, large-scale training infrastructure, and alignment techniques. The model family has been continuously refined through real-world deployment across enterprise and consumer applications.',
  })
}

export default db