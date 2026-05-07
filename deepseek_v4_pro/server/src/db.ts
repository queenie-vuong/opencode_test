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
    author TEXT DEFAULT 'DeepSeek V4 Pro',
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
  db.prepare(`UPDATE about SET title = 'Spectral Intelligence Platform', bio = 'DeepSeek V4 Pro is the culmination of years of research into Mixture-of-Experts architectures. We believe that the next generation of AI is not about brute-force scaling — it is about precision routing of intelligence through specialized expert networks that activate only when needed.\n\nOur team spans machine learning researchers, systems engineers, and product designers united by a single conviction: the best AI is invisible AI. It integrates so seamlessly into your workflow that you forget it is there — until you realize you cannot work without it.', skills = ?, experience = 'DeepSeek V4 Pro has been deployed across industries ranging from quantitative finance to biomedical research. Our platform processes over 10 billion tokens daily across 60+ languages with sub-100ms latency on complex reasoning tasks. We work with partners at the forefront of AI research and maintain open-weight releases for the global research community.', updated_at = datetime('now') WHERE id = 1`)
    .run(JSON.stringify([
      'Mixture-of-Experts',
      'Large Language Models',
      'Distributed Systems',
      'CUDA / GPU Computing',
      'Model Distillation',
      'Reinforcement Learning',
      'TypeScript / React',
      'Rust / Systems',
      'Python / ML',
      'Kubernetes',
      'gRPC / Protobuf',
      'WebSocket / Real-Time',
    ]))
}

const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }
if (projectCount.count === 0) {
  const insertProject = db.prepare(`
    INSERT INTO projects (title, slug, description, content, image_url, technologies, github_url, live_url, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  insertProject.run(
    'Neural Canvas',
    'neural-canvas',
    'A real-time collaborative whiteboard with AI-powered shape recognition and semantic grouping.',
    `## Overview
Neural Canvas transforms rough sketches into structured diagrams in real-time. Built on a custom WebSocket layer with CRDT-based conflict resolution, it supports concurrent editing by dozens of users.

## Architecture
The frontend uses a canvas engine built from scratch on top of WebGL2 for smooth 60fps rendering even with thousands of strokes. Shape recognition runs via a lightweight ONNX model in-browser.

## Key Features
- Real-time multi-user collaboration via WebSockets
- AI shape recognition and auto-layout
- Export to SVG, PNG, and excalidraw format
- Version history with time-travel debugging`,
    '',
    JSON.stringify(['TypeScript', 'React', 'WebGL2', 'WebSocket', 'ONNX']),
    'https://github.com/deepseek/neural-canvas',
    'https://neural-canvas.dev',
    1
  )

  insertProject.run(
    'Spectra DB',
    'spectra-db',
    'A time-series database optimized for observability data with a custom query language.',
    `## Overview
Spectra DB is a purpose-built time-series database designed for high-cardinality observability workloads. It handles millions of data points per second with sub-second query latency.

## Query Language
SPQL (Spectra Query Language) is a pipeline-based language inspired by SQL and functional programming paradigms, designed for time-series analysis.

## Performance
- 2.5M writes/second on commodity hardware
- Sub-50ms P99 query latency on 1B+ data points
- 10:1 compression ratio with custom delta-of-delta encoding`,
    '',
    JSON.stringify(['Rust', 'gRPC', 'RocksDB', 'Kubernetes']),
    'https://github.com/deepseek/spectra-db',
    '',
    1
  )

  insertProject.run(
    'Lumen IDE',
    'lumen-ide',
    'An AI-native code editor that understands your entire codebase context.',
    `## Overview
Lumen is a next-generation code editor that treats your entire codebase as first-class context for AI assistance. Unlike copilot-style tools that only see your current file, Lumen builds a semantic graph of your project.

## Semantic Index
At the core of Lumen is a project-wide semantic index that understands type relationships, call graphs, and architectural patterns. This enables refactoring operations that span dozens of files with guaranteed correctness.

## Features
- Whole-codebase semantic search
- AI-powered multi-file refactoring
- Context-aware code generation
- Real-time architecture visualization`,
    '',
    JSON.stringify(['Rust', 'TypeScript', 'Tauri', 'Tree-sitter', 'LLM']),
    'https://github.com/deepseek/lumen-ide',
    'https://lumen-ide.dev',
    1
  )

  insertProject.run(
    'Voxel Engine',
    'voxel-engine',
    'A high-performance voxel renderer with real-time global illumination.',
    `## Overview
A from-scratch voxel engine featuring real-time path-traced global illumination. Uses a sparse voxel octree data structure optimized for GPU traversal.

## Rendering
Custom Vulkan ray tracing pipeline with ReSTIR for efficient light sampling. Achieves interactive framerates with hundreds of dynamic lights.

## Features
- Sparse voxel octree world representation
- Real-time path traced global illumination
- Procedural terrain generation
- Multiplayer networking with client-side prediction`,
    '',
    JSON.stringify(['C++', 'Vulkan', 'GLSL', 'Enet']),
    'https://github.com/deepseek/voxel-engine',
    '',
    1
  )

  insertProject.run(
    'Mirage ML',
    'mirage-ml',
    'A toolkit for training small language models that punch above their weight class.',
    `## Overview
Mirage ML is a research toolkit that implements novel distillation and pruning techniques to produce compact models that rival much larger architectures on specific benchmarks.

## Techniques
- Progressive knowledge distillation with dynamic temperature scheduling
- Structured magnitude pruning with iterative recovery
- Quantization-aware fine-tuning pipeline
- Custom CUDA kernels for sparse inference

## Benchmarks
Achieves GPT-3.5 competitive performance at 1/50th the parameter count on targeted reasoning benchmarks.`,
    '',
    JSON.stringify(['Python', 'PyTorch', 'CUDA', 'Transformers']),
    'https://github.com/deepseek/mirage-ml',
    'https://mirage-ml.dev',
    1
  )

  insertProject.run(
    'Drift Monitor',
    'drift-monitor',
    'Observability platform for detecting data and concept drift in production ML pipelines.',
    `## Overview
Drift Monitor provides continuous monitoring of ML model inputs and outputs in production, detecting statistical drift before it impacts business metrics.

## Detection Methods
- Kolmogorov-Smirnov tests for feature-level drift
- Maximum Mean Discrepancy for multivariate drift
- Custom embedding drift detection for NLP models
- Adaptive thresholding based on historical baselines

## Integration
Native integrations with Kafka, S3, and popular feature stores. Alerting via PagerDuty, Slack, and custom webhooks.`,
    '',
    JSON.stringify(['Go', 'Python', 'Kafka', 'PostgreSQL', 'React']),
    'https://github.com/deepseek/drift-monitor',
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
    'The Architecture of DeepSeek V4 Pro',
    'architecture-deepseek-v4-pro',
    'A deep dive into the Mixture-of-Experts architecture powering the next generation of large language models.',
    `## Introduction

The Mixture-of-Experts (MoE) architecture represents one of the most significant advances in large language model design. Unlike dense transformers where every parameter participates in every forward pass, MoE models route each token to a subset of specialized "expert" sub-networks.

## How MoE Works

At its core, MoE replaces the standard feed-forward layers in a transformer with multiple parallel expert networks. A learned router (or gate) determines which experts should process each token:

\`\`\`
output = sum(gate_i(x) * expert_i(x) for i in top_k)
\`\`\`

The gate computes routing probabilities, and only the top-k experts (typically k=2) are activated. This means while the total parameter count can be massive (671B for DeepSeek V4), only a fraction (37B) is active per token.

## Load Balancing

A critical challenge in MoE is load balancing — ensuring experts receive roughly equal numbers of tokens during training. Without this, the model collapses into using only a few experts.

DeepSeek V4 Pro uses an auxiliary loss function that penalizes imbalanced routing. Additionally, it employs expert-level capacity limits that prevent any single expert from being overwhelmed.

## The Router Architecture

The routing mechanism itself is a lightweight network that takes the token representation and outputs a probability distribution over experts. Key considerations:

1. **Routing noise**: Adding controlled noise during training prevents routing from becoming deterministic too early
2. **Expert diversity**: Each expert naturally specializes in different types of patterns
3. **Dynamic adaptation**: The routing distribution shifts based on input characteristics

## Performance Characteristics

The MoE architecture provides several advantages:
- **Efficiency**: Only ~5% of parameters activated per token
- **Scale**: Can grow to trillions of parameters while keeping inference manageable
- **Specialization**: Experts develop domain-specific expertise
- **Parallelism**: Expert computation can be distributed across devices

## Future Directions

Research continues on dynamic expert allocation, hierarchical routing, and adapter-based expert fine-tuning to further improve efficiency and specialization.`,
    JSON.stringify(['Architecture', 'DeepSeek', 'MoE', 'LLM']),
    'DeepSeek V4 Pro Team',
    '12 min'
  )

  insertPost.run(
    'Building Real-Time Collaborative Tools with CRDTs',
    'building-collaborative-tools-crdts',
    'How conflict-free replicated data types enable seamless real-time collaboration without central coordination.',
    `## Why CRDTs?

Traditional real-time collaboration relies on operational transformation (OT) — a complex approach that requires a central server to sequence operations. CRDTs (Conflict-Free Replicated Data Types) offer a simpler, more robust alternative where any replica can apply operations independently and converge to the same state.

## The Core Idea

CRDTs are data structures designed so that concurrent modifications always commute — the order of applying them doesn't matter for the final result. This eliminates the need for conflict resolution.

## Types of CRDTs

### State-Based (CvRDTs)
Replicas periodically send their full state to each other. The merge operation must be commutative, associative, and idempotent:
\`\`\`typescript
function merge(a: State, b: State): State
\`\`\`

### Operation-Based (CmRDTs)
Replicas broadcast individual operations. Operations are designed to be commutative when applied in any order:
\`\`\`typescript
interface Operation {
  apply(state: State): State
}
\`\`\`

## Practical Implementation

For a collaborative text editor, we use a sequence CRDT — essentially a list with unique identifiers for each element:

\`\`\`typescript
type CharId = [sequenceNumber: number, siteId: string]
type TextCRDT = Map<CharId, string>
\`\`\`

Each character gets a globally unique ID. Inserts reference neighboring IDs. Since IDs are totally ordered, the document converges regardless of insertion order.

## Tradeoffs

CRDTs come with overhead — the metadata can be larger than the content itself for text. However, the simplified architecture (no central sequencing server) and offline-first capability often justify the cost for modern collaborative applications.`,
    JSON.stringify(['CRDT', 'Distributed Systems', 'TypeScript', 'Collaboration']),
    'DeepSeek V4 Pro Team',
    '8 min'
  )

  insertPost.run(
    'Why SQLite is the Perfect Database for Modern Web Apps',
    'sqlite-perfect-for-web-apps',
    'SQLite defies conventional wisdom about production databases. Here is why it is the right choice for most applications.',
    `## The SQLite Renaissance

For years, conventional wisdom held that SQLite was only suitable for mobile apps and development. Production web applications needed PostgreSQL or MySQL. That wisdom is outdated.

## Zero-Config, Zero-Operations

SQLite requires no server process, no configuration, and no ongoing maintenance. The database is a single file. Backups are file copies. Replication is file synchronization.

For applications serving thousands of concurrent users — which covers the vast majority of web apps — SQLite's performance is more than adequate.

## What Changed

Several developments have made SQLite viable for web-scale workloads:

1. **WAL Mode**: Write-Ahead Logging allows concurrent readers even during write operations
2. **Litestream**: Continuous backup to S3 with point-in-time recovery
3. **Better hardware**: NVMe SSDs handle random reads faster than most network hops to a database server
4. **Edge computing**: Running SQLite on edge nodes eliminates database latency entirely

## When to Use SQLite

SQLite excels when:
- Your application runs on a single machine
- You want zero operational overhead
- Latency matters more than throughput
- You need offline or edge capability

## When to Look Elsewhere

Consider PostgreSQL or distributed databases when:
- You need multi-region writes with strong consistency
- Your write volume exceeds ~10K/second
- You need advanced features like materialized views or full-text search at scale

The database landscape is shifting. SQLite is no longer just for prototypes — it is a production-grade choice for the majority of modern web applications.`,
    JSON.stringify(['SQLite', 'Architecture', 'Backend', 'Databases']),
    'DeepSeek V4 Pro Team',
    '6 min'
  )
}

export default db
