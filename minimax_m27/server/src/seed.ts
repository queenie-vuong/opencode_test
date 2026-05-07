import db from './db.js'

const projects = [
  {
    slug: 'neural-synth',
    title: 'Neural Synth',
    description: 'Real-time audio synthesis powered by transformer-based neural networks.',
    content: 'A high-performance audio synthesis engine leveraging transformer architectures for real-time sound generation.',
    featured: 1,
    technologies: JSON.stringify(['WebAudio', 'TensorFlow.js', 'WebAssembly', 'Rust']),
  },
  {
    slug: 'quantum-viz',
    title: 'Quantum Viz',
    description: 'Interactive visualization of quantum circuit execution on NISQ devices.',
    content: 'Visualization tool for quantum circuits with support for IBM Quantum and Google Cirq backends.',
    featured: 1,
    technologies: JSON.stringify(['Python', 'Qiskit', 'Three.js', 'WebGL']),
  },
  {
    slug: 'spectral-db',
    title: 'Spectral DB',
    description: 'Embeddings-first database with sub-millisecond vector similarity search.',
    content: 'A purpose-built vector database optimized for embeddings with HNSW indexing.',
    featured: 0,
    technologies: JSON.stringify(['Rust', 'gRPC', 'Docker', 'Kubernetes']),
  },
  {
    slug: 'context-7b',
    title: 'Context-7B',
    description: '7-billion parameter language model with 256K context window.',
    content: 'Efficient long-context language model with grouped-query attention and sliding window caching.',
    featured: 1,
    technologies: JSON.stringify(['PyTorch', 'CUDA', 'Triton', 'FlashAttention']),
  },
  {
    slug: 'neuroglancer',
    title: 'Neuroglancer',
    description: 'Browser-based 3D neural network architecture visualization and debugging tool.',
    content: 'Interactive visualization for deep neural network internals with WebGPU acceleration.',
    featured: 0,
    technologies: JSON.stringify(['WebGPU', 'TypeScript', 'React', 'WGSL']),
  },
  {
    slug: 'memo-32k',
    title: 'Memo-32K',
    description: 'Efficient attention mechanism reducing KV-cache by 32x for long documents.',
    content: 'Sparse attention mechanism achieving 32x KV-cache compression for long-document processing.',
    featured: 0,
    technologies: JSON.stringify(['C++', 'CUDA', 'PyTorch', 'SGLang']),
  },
]

const blogPosts = [
  {
    slug: 'sparse-attention-paper',
    title: 'Memo-32K: Sparse Attention at Scale',
    excerpt: 'How we achieved 32x KV-cache compression while maintaining model accuracy.',
    content: 'Detailed breakdown of our sparse attention mechanism that achieves 32x compression.',
    published_at: '2024-01-15T10:00:00Z',
  },
  {
    slug: 'training-channels',
    title: 'Mixture of Experts at Scale',
    excerpt: 'Lessons learned from training 100B+ parameter MoE models in production.',
    content: 'Practical insights on distributed training of mixture-of-experts models.',
    published_at: '2024-02-20T14:30:00Z',
  },
  {
    slug: 'inference-optimization',
    title: 'Batching Strategies for LLM Inference',
    excerpt: 'Maximizing GPU utilization with speculative decoding and continuous batching.',
    content: 'A deep dive into inference optimization techniques for large language models.',
    published_at: '2024-03-10T09:15:00Z',
  },
]

const deleteProjects = db.prepare('DELETE FROM projects')
const deleteBlog = db.prepare('DELETE FROM blog_posts')

deleteProjects.run()
deleteBlog.run()

const insertProject = db.prepare(`
  INSERT INTO projects (slug, title, description, content, featured, technologies)
  VALUES (@slug, @title, @description, @content, @featured, @technologies)
`)

const insertBlog = db.prepare(`
  INSERT INTO blog_posts (slug, title, excerpt, content, published_at)
  VALUES (@slug, @title, @excerpt, @content, @published_at)
`)

for (const p of projects) insertProject.run(p)
for (const b of blogPosts) insertBlog.run(b)

console.log(`[seed] ${projects.length} projects, ${blogPosts.length} blog posts inserted`)