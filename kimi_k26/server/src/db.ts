import Database from 'better-sqlite3'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '..', 'data.db')

const db: Database.Database = new Database(dbPath)

db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT DEFAULT '',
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
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT DEFAULT '',
    content TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    tags TEXT DEFAULT '[]',
    author TEXT DEFAULT 'Kimi K2.6 Athenaeum',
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
    id INTEGER PRIMARY KEY CHECK (id = 1),
    title TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    skills TEXT DEFAULT '[]',
    experience TEXT DEFAULT '',
    updated_at TEXT DEFAULT (datetime('now'))
  );
`)

const aboutExists = db.prepare('SELECT id FROM about WHERE id = 1').get()
if (!aboutExists) {
  db.prepare(`INSERT INTO about (id, title, bio, skills, experience) VALUES (1, '', '', '[]', '')`).run()
}

const aboutRow = db.prepare('SELECT bio, skills, experience FROM about WHERE id = 1').get() as { bio: string; skills: string; experience: string }
if (!aboutRow.bio && JSON.parse(aboutRow.skills).length === 0 && !aboutRow.experience) {
  db.prepare(`UPDATE about SET title = 'The Athenaeum of Cognition', bio = 'Kimi K2.6 is the culmination of patient scholarship in the art of machine reasoning. We do not merely scale parameters — we cultivate understanding through carefully orchestrated networks of expertise, each trained to illuminate a different facet of human knowledge.\n\nOur fellowship comprises linguists, logicians, engineers, and poets united by a singular conviction: the finest intelligence is that which reads between the lines. It perceives not only what is written, but what is implied — the silences, the allusions, the architecture of thought beneath the surface.', skills = ?, experience = 'The Athenaeum has been consulted across disciplines from classical philology to quantum informatics. Our engine processes billions of tokens daily in more than sixty tongues, preserving the nuance of each. We maintain open codices for the global scholarly community and collaborate with institutions at the vanguard of artificial cognition.', updated_at = datetime('now') WHERE id = 1`)
    .run(JSON.stringify([
      'Mixture-of-Experts',
      'Long-Context Reasoning',
      'Multilingual Philology',
      'Semantic Analysis',
      'Reinforcement Learning',
      'Model Distillation',
      'TypeScript / React',
      'Rust / Systems',
      'Python / ML',
      'Distributed Computing',
      'Graph Neural Networks',
      'Attention Mechanisms',
    ]))
}

const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }
if (projectCount.count === 0) {
  const insertProject = db.prepare(`
    INSERT INTO projects (title, slug, description, content, image_url, technologies, github_url, live_url, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  insertProject.run(
    'The Scriptorium',
    'the-scriptorium',
    'A collaborative manuscript environment with semantic annotation and cross-reference linking.',
    `## Overview
The Scriptorium transforms solitary drafting into a living conversation between minds. Built atop a CRDT foundation with WebSocket relay, it supports concurrent inscription by dozens of scholars without conflict.

## Architecture
The interface employs a custom rendering engine optimized for long-form prose. Semantic annotation runs via a lightweight transformer model in-browser, suggesting cross-references and contextual notes in real time.

## Key Features
- Real-time collaborative editing via CRDTs and WebSockets
- AI-powered semantic annotation and auto-citation
- Export to LaTeX, Markdown, and vellum PDF
- Version history with temporal navigation`,
    '',
    JSON.stringify(['TypeScript', 'React', 'WebSocket', 'CRDT', 'ONNX']),
    'https://github.com/kimi/the-scriptorium',
    'https://scriptorium.athenaeum',
    1
  )

  insertProject.run(
    'The Archives',
    'the-archives',
    'A temporal knowledge repository optimized for high-cardinality scholarly queries with a custom dialect.',
    `## Overview
The Archives is a purpose-built repository for time-series knowledge — lecture transcripts, revision histories, observational logs. It handles millions of entries per second with sub-second retrieval.

## Query Dialect
AQL (Athenaeum Query Language) is a pipeline-based tongue inspired by predicate logic and temporal calculus, designed for chronological analysis.

## Performance
- 2.5M writes per second on commodity hardware
- Sub-50ms P99 query latency across one billion records
- 10:1 compression via custom delta-of-delta encoding`,
    '',
    JSON.stringify(['Rust', 'gRPC', 'RocksDB', 'Kubernetes']),
    'https://github.com/kimi/the-archives',
    '',
    1
  )

  insertProject.run(
    'The Lectorium',
    'the-lectorium',
    'An AI-native reading environment that understands the full corpus as first-class context.',
    `## Overview
The Lectorium treats your entire library as a unified body of knowledge. Unlike tools that see only the present page, it builds a semantic graph of your entire collection.

## Semantic Index
At its heart lies a corpus-wide semantic index comprehending thematic relationships, citation networks, and historical lineages. This enables cross-textual inquiry spanning hundreds of volumes.

## Features
- Whole-library semantic search
- AI-powered thematic synthesis across texts
- Context-aware marginalia generation
- Real-time knowledge cartography`,
    '',
    JSON.stringify(['Rust', 'TypeScript', 'Tauri', 'Tree-sitter', 'LLM']),
    'https://github.com/kimi/the-lectorium',
    'https://lectorium.athenaeum',
    1
  )

  insertProject.run(
    'The Cartographer',
    'the-cartographer',
    'A high-dimensional knowledge mapper with real-time topological illumination.',
    `## Overview
A from-scratch knowledge graph engine featuring real-time force-directed layout with path-traced edge illumination. Uses a sparse adjacency octree optimized for GPU traversal.

## Rendering
Custom Vulkan ray-tracing pipeline with efficient light sampling. Achieves interactive framerates with hundreds of dynamic relationships.

## Features
- Sparse octree world representation
- Real-time path-traced topological illumination
- Procedural knowledge terrain generation
- Multi-scholar networking with state prediction`,
    '',
    JSON.stringify(['C++', 'Vulkan', 'GLSL', 'Enet']),
    'https://github.com/kimi/the-cartographer',
    '',
    1
  )

  insertProject.run(
    'The Alchemist',
    'the-alchemist',
    'A toolkit for distilling vast models into compact, potent formulations.',
    `## Overview
The Alchemist implements novel distillation and pruning techniques to produce compact models that rival much larger architectures on targeted benchmarks.

## Techniques
- Progressive knowledge distillation with dynamic temperature scheduling
- Structured magnitude pruning with iterative recovery
- Quantization-aware fine-tuning pipeline
- Custom CUDA kernels for sparse inference

## Benchmarks
Achieves competitive performance at one-fiftieth the parameter count on targeted reasoning benchmarks.`,
    '',
    JSON.stringify(['Python', 'PyTorch', 'CUDA', 'Transformers']),
    'https://github.com/kimi/the-alchemist',
    'https://alchemist.athenaeum',
    1
  )

  insertProject.run(
    'The Observatory',
    'the-observatory',
    'A monitoring platform for detecting conceptual drift in production reasoning pipelines.',
    `## Overview
The Observatory provides continuous surveillance of model inputs and outputs, detecting statistical drift before it degrades scholarly output.

## Detection Methods
- Kolmogorov-Smirnov tests for feature-level drift
- Maximum Mean Discrepancy for multivariate drift
- Custom embedding drift detection for linguistic models
- Adaptive thresholding based on historical baselines

## Integration
Native integrations with Kafka, S3, and popular feature stores. Alerting via custom webhooks.`,
    '',
    JSON.stringify(['Go', 'Python', 'Kafka', 'PostgreSQL', 'React']),
    'https://github.com/kimi/the-observatory',
    '',
    0
  )
}

const blogCount = db.prepare('SELECT COUNT(*) as count FROM blog_posts').get() as { count: number }
if (blogCount.count === 0) {
  const insertPost = db.prepare(`
    INSERT INTO blog_posts (title, slug, excerpt, content, tags, author, read_time)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  insertPost.run(
    'The Architecture of Kimi K2.6',
    'architecture-kimi-k26',
    'A treatise on the Mixture-of-Experts architecture that powers the next generation of scholarly language models.',
    `## Introduction

The Mixture-of-Experts (MoE) architecture represents one of the most significant advances in large language model design. Unlike dense transformers where every parameter participates in every forward pass, MoE models route each token to a subset of specialized "expert" sub-networks.

## How MoE Works

At its core, MoE replaces the standard feed-forward layers in a transformer with multiple parallel expert networks. A learned router determines which experts should process each token:

\`\`\`
output = sum(gate_i(x) * expert_i(x) for i in top_k)
\`\`\`

The gate computes routing probabilities, and only the top-k experts are activated. This means while the total parameter count can be massive, only a fraction is active per token.

## Load Balancing

A critical challenge in MoE is load balancing — ensuring experts receive roughly equal numbers of tokens during training. Without this, the model collapses into using only a few experts.

Kimi K2.6 employs an auxiliary loss function that penalizes imbalanced routing, alongside expert-level capacity limits.

## The Router Architecture

Key considerations in routing design:

1. **Routing noise**: Controlled noise prevents premature determinism
2. **Expert diversity**: Each expert naturally specializes in different patterns
3. **Dynamic adaptation**: The routing distribution shifts based on input characteristics

## Performance Characteristics

- **Efficiency**: Only ~5% of parameters activated per token
- **Scale**: Can grow to trillions of parameters while keeping inference manageable
- **Specialization**: Experts develop domain-specific expertise
- **Parallelism**: Expert computation can be distributed across devices`,
    JSON.stringify(['Architecture', 'Kimi', 'MoE', 'LLM']),
    'Kimi K2.6 Athenaeum',
    '12 min'
  )

  insertPost.run(
    'On Collaborative Scholarship and CRDTs',
    'collaborative-scholarship-crdts',
    'How conflict-free replicated data types enable seamless scholarly collaboration without central coordination.',
    `## Why CRDTs?

Traditional collaboration relies on operational transformation — a complex approach requiring a central server. CRDTs offer a simpler, more robust alternative where any replica can apply operations independently and converge to the same state.

## The Core Idea

CRDTs are data structures designed so that concurrent modifications always commute. This eliminates the need for conflict resolution.

## Types of CRDTs

### State-Based (CvRDTs)
Replicas periodically send their full state. The merge operation must be commutative, associative, and idempotent.

### Operation-Based (CmRDTs)
Replicas broadcast individual operations designed to be commutative.

## Practical Implementation

For a collaborative text editor, we use a sequence CRDT — essentially a list with unique identifiers for each element:

\`\`\`
type CharId = [sequenceNumber: number, siteId: string]
type TextCRDT = Map<CharId, string>
\`\`\`

Each character gets a globally unique ID. Inserts reference neighboring IDs. Since IDs are totally ordered, the document converges regardless of insertion order.

## Tradeoffs

CRDTs come with metadata overhead, but the simplified architecture and offline-first capability often justify the cost for modern collaborative applications.`,
    JSON.stringify(['CRDT', 'Distributed Systems', 'TypeScript', 'Collaboration']),
    'Kimi K2.6 Athenaeum',
    '8 min'
  )

  insertPost.run(
    'Why SQLite Deserves a Place in the Modern Library',
    'sqlite-modern-library',
    'SQLite defies conventional wisdom about production databases. Here is why it belongs in every scholar\'s toolkit.',
    `## The SQLite Renaissance

For years, conventional wisdom held that SQLite was only suitable for prototyping. That wisdom is outdated.

## Zero-Config, Zero-Operations

SQLite requires no server process, no configuration, and no ongoing maintenance. The database is a single file. Backups are file copies. Replication is file synchronization.

## What Changed

Several developments have made SQLite viable for web-scale workloads:

1. **WAL Mode**: Write-Ahead Logging allows concurrent readers during writes
2. **Litestream**: Continuous backup to S3 with point-in-time recovery
3. **Better hardware**: NVMe SSDs handle random reads faster than network hops
4. **Edge computing**: Running SQLite on edge nodes eliminates database latency

## When to Use SQLite

SQLite excels when:
- Your application runs on a single machine
- You want zero operational overhead
- Latency matters more than throughput
- You need offline or edge capability

## When to Look Elsewhere

Consider PostgreSQL when:
- You need multi-region writes with strong consistency
- Your write volume exceeds ~10K/second
- You need advanced features like materialized views at scale`,
    JSON.stringify(['SQLite', 'Architecture', 'Backend', 'Databases']),
    'Kimi K2.6 Athenaeum',
    '6 min'
  )
}

export default db
