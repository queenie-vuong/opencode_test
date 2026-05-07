import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.join(__dirname, '..', 'data.db')

const db = new Database(dbPath)

db.pragma('journal_mode = WAL')

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL,
      content TEXT NOT NULL,
      image TEXT,
      technologies TEXT,
      github_url TEXT,
      live_url TEXT,
      featured INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      author TEXT DEFAULT 'Qwen',
      tags TEXT,
      read_time TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS about (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      bio TEXT NOT NULL,
      skills TEXT,
      experience TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }
  if (projectCount.count === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (title, slug, description, content, technologies, github_url, live_url, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const projects = [
      ['Neural Canvas', 'neural-canvas', 'AI-powered generative art platform that transforms text into visual masterpieces.', '## Neural Canvas\n\nA revolutionary platform that combines machine learning with creative expression.\n\n### Features\n- Text-to-image generation\n- Style transfer\n- Collaborative editing\n- Export in multiple formats\n\nBuilt with cutting-edge AI models to empower creators.', '["Python", "PyTorch", "React", "FastAPI"]', 'https://github.com', 'https://neuralcanvas.io', 1],
      ['Spectra DB', 'spectra-db', 'High-performance distributed database with real-time synchronization.', '## Spectra DB\n\nA next-generation database designed for modern applications.\n\n### Architecture\n- Distributed consensus\n- Real-time sync\n- Horizontal scaling\n- ACID compliance\n\nPerfect for applications requiring low-latency global access.', '["Rust", "gRPC", "Kubernetes"]', 'https://github.com', 'https://spectradb.dev', 1],
      ['Lumen IDE', 'lumen-ide', 'Browser-based development environment with intelligent code assistance.', '## Lumen IDE\n\nYour complete development environment in the browser.\n\n### Capabilities\n- Multi-language support\n- AI code completion\n- Integrated terminal\n- Git integration\n\nDevelop anywhere, anytime.', '["TypeScript", "WebAssembly", " Monaco"]', 'https://github.com', 'https://lumenide.io', 1],
      ['Voxel Engine', 'voxel-engine', 'Real-time 3D rendering engine optimized for web experiences.', '## Voxel Engine\n\nBringing 3D to the web with unprecedented performance.\n\n### Highlights\n- WebGL 2.0 rendering\n- Physics simulation\n- Asset pipeline\n- Cross-platform\n\nCreate immersive 3D experiences that run anywhere.', '["C++", "WebGL", "WASM"]', 'https://github.com', null, 0],
      ['Mirage ML', 'mirage-ml', 'Automated machine learning pipeline for rapid model deployment.', '## Mirage ML\n\nStreamline your ML workflow from data to production.\n\n### Pipeline\n- Data preprocessing\n- AutoML training\n- Model evaluation\n- One-click deployment\n\nReduce time-to-production from weeks to hours.', '["Python", "TensorFlow", "Docker"]', 'https://github.com', 'https://mirageml.ai', 1],
      ['Drift Monitor', 'drift-monitor', 'Real-time application performance monitoring and alerting.', '## Drift Monitor\n\nStay ahead of issues with intelligent monitoring.\n\n### Features\n- Real-time metrics\n- Anomaly detection\n- Custom alerts\n- Team notifications\n\nKnow before your users do.', '["Go", "React", "Prometheus"]', 'https://github.com', 'https://driftmonitor.io', 0],
    ]

    const insertMany = db.transaction((projects) => {
      for (const p of projects) {
        insertProject.run(...p)
      }
    })
    insertMany(projects)
  }

  const blogCount = db.prepare('SELECT COUNT(*) as count FROM blog_posts').get() as { count: number }
  if (blogCount.count === 0) {
    const insertBlog = db.prepare(`
      INSERT INTO blog_posts (title, slug, excerpt, content, author, tags, read_time)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)

    const posts = [
      ['Architecture of Qwen 36 Plus', 'architecture-qwen-36', 'Deep dive into the system architecture and design decisions.', '## Architecture Overview\n\nQwen 36 Plus represents a new approach to AI system design.\n\n### Core Principles\n- Modularity\n- Scalability\n- Performance\n- Developer experience\n\nThe architecture follows a microservices pattern with clear separation of concerns.', 'Qwen', '["Architecture", "AI", "Design"]', '8 min read'],
      ['The Future of CRDTs', 'future-of-crdts', 'How conflict-free replicated data types are reshaping collaboration.', '## CRDTs Explained\n\nConflict-free Replicated Data Types enable seamless collaboration.\n\n### Why CRDTs Matter\n- No central authority\n- Offline-first capability\n- Automatic conflict resolution\n- Mathematical guarantees\n\nThe future of collaborative software is distributed.', 'Qwen', '["CRDTs", "Distributed Systems"]', '6 min read'],
      ['SQLite for Production Apps', 'sqlite-production', 'Why SQLite is making a comeback in modern web applications.', '## SQLite Renaissance\n\nSQLite is no longer just for prototyping.\n\n### Modern Use Cases\n- Edge computing\n- Local-first software\n- Embedded analytics\n- Mobile backends\n\nWith WAL mode and proper tooling, SQLite handles production workloads beautifully.', 'Qwen', '["SQLite", "Database", "Web"]', '5 min read'],
    ]

    const insertMany = db.transaction((posts) => {
      for (const p of posts) {
        insertBlog.run(...p)
      }
    })
    insertMany(posts)
  }

  const aboutCount = db.prepare('SELECT COUNT(*) as count FROM about').get() as { count: number }
  if (aboutCount.count === 0) {
    db.prepare(`
      INSERT INTO about (title, bio, skills, experience)
      VALUES (?, ?, ?, ?)
    `).run(
      'Qwen 36 Plus',
      'A next-generation AI platform built for performance, flexibility, and developer experience. We combine cutting-edge research with practical engineering to deliver tools that empower creators and developers worldwide.',
      '["Machine Learning", "Distributed Systems", "Web Development", "Database Design", "Cloud Architecture", "DevOps", "TypeScript", "Python", "Rust", "React", "GraphQL", "Kubernetes"]',
      'Founded with a mission to democratize AI technology. Our team brings together expertise from academia and industry to build products that push the boundaries of what is possible.'
    )
  }
}

export { db }
