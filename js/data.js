// Portfolio Data — Rutvej Waghela
// Single source of truth for profile website content

const PORTFOLIO_DATA = {
  personal: {
    name: 'Rutvej Waghela',
    domain: 'rutvejwaghela.com',
    title: 'Senior Software Engineer',
    tagline: 'Backend Architecture · Distributed Systems · Production AI',
    badge: 'Open to engineering & architecture discussions',
    bio: `Senior Software Engineer with 6+ years of experience building scalable backend services, event-driven pipelines, and production AI tooling. Focused on system resilience, clean architecture, and autonomous developer infrastructure.`,
    quote: `"The best systems are often invisible. They don't change what happens when everything works — they quietly step in only when something doesn't."`,
    email: 'waghela.rutvej1@gmail.com',
    location: 'India',
    socials: {
      github: 'https://github.com/rutvej',
      linkedin: 'https://in.linkedin.com/in/rutvej-waghela-409244198',
      blog: 'https://medium.com/@waghela.rutvej1',
      email: 'mailto:waghela.rutvej1@gmail.com'
    },
    highlights: [
      { value: '6+ yrs', label: 'Backend & Systems' },
      { value: 'AI + Cloud', label: 'Production Tooling' },
      { value: '55+ ★', label: 'Open Source (DAA)' },
      { value: 'GCP & AWS', label: 'Cloud Architecture' }
    ]
  },

  projects: [
    {
      name: 'DAA — Debugging Autonomous Agent',
      badge: 'Featured · Open Source',
      summary: 'Self-hosted, stateless AI SRE agent & GitHub Action that triages production errors, investigates root causes across commits, logs, and traces, and automatically opens pull requests with fixes.',
      highlights: [
        'Ingests Sentry, Datadog, Prometheus & CloudWatch webhooks or runs natively as a GitHub Action',
        'SHA-256 error deduplication + ReAct agent with bounded tool-call safety',
        'Supports Gemini, GPT-4o, Claude, and local Ollama models via zero-ops Docker'
      ],
      tech: ['Python', 'LangChain', 'Docker', 'GitHub Actions', 'FastAPI', 'Gemini / LLMs'],
      githubUrl: 'https://github.com/rutvej/DAA',
      liveUrl: 'https://rutvejwaghela.com/DAA/',
      featured: true
    },
    {
      name: 'DAA E2E Demo — Autonomous Redis OOM Fix',
      badge: 'Reference Demo',
      summary: 'End-to-end demonstration of DAA catching a live Redis out-of-memory production failure, tracing the root cause, and opening a verified fix PR automatically.',
      highlights: [
        'Reproduces realistic production load & memory exhaustion',
        'Demonstrates webhook ingestion -> root-cause postmortem -> automated PR'
      ],
      tech: ['Python', 'Redis', 'Docker Compose', 'Webhooks'],
      githubUrl: 'https://github.com/rutvej/daa_e2e_demo',
      liveUrl: null,
      featured: false
    }
  ],

  skills: [
    {
      category: 'Backend & APIs',
      items: ['Python', 'Go', 'FastAPI', 'Django', 'Flask', 'Node.js', 'Laravel', 'gRPC', 'REST APIs']
    },
    {
      category: 'AI & Agentic Systems',
      items: ['LLMs', 'RAG', 'Gemini', 'OpenAI', 'MCP', 'Agentic Workflows', 'LanceDB', 'DuckDB', 'Vertex AI']
    },
    {
      category: 'Messaging & Streaming',
      items: ['Kafka', 'RabbitMQ', 'Google Pub/Sub', 'AmazonMQ', 'Celery', 'Apache Airflow']
    },
    {
      category: 'Cloud & Infrastructure',
      items: ['GCP (Cloud Run, App Engine)', 'AWS (Lambda, ECS, Fargate, S3)', 'Docker', 'Terraform', 'GitHub Actions', 'GitLab CI/CD']
    },
    {
      category: 'Databases & Analytics',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'BigQuery', 'Athena', 'Glue']
    },
    {
      category: 'Languages',
      items: ['Python', 'Go', 'JavaScript', 'SQL', 'PHP']
    }
  ],

  education: {
    degree: 'B.Sc. in Information Technology',
    institution: 'University of Mumbai',
    period: '2016 – 2019',
    cgpa: '7.6 / 10'
  },

  blog: [
    {
      title: 'What a Sharing Rickshaw Driver Taught Me About Trust in UPI Payments',
      date: '2026-06-28',
      readTime: 'Medium · Distributed Trust',
      excerpt: 'A thought experiment on offline-first payment verification inspired by a simple conversation — building trust into exception flows without changing the normal payment experience.',
      url: 'https://medium.com/@waghela.rutvej1/what-a-sharing-rickshaw-driver-taught-me-about-trust-in-upi-payments-7a6ad2e98df8'
    },
    {
      title: 'JSON Packages to Go',
      date: '2022-03-09',
      readTime: 'Medium · Go',
      excerpt: 'JSON is the lingua franca of APIs, yet manipulating dynamic payloads in Go can be tricky. A practical look at two packages that make it ergonomic.',
      url: 'https://medium.com/@waghela.rutvej1/json-packages-to-go-e03c68f37993'
    }
  ]
};
