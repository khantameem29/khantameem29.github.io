// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Tameem Khan',
  roles: ['AI Engineer', 'Software Engineer'],
  intro:
    'I build scalable backend systems and intelligent applications, combining software engineering with AI to solve real-world problems.',
  photo: '/images/tameem.webp',
  photoFallback: '/images/tameem.jpg',
  resume: '/Tameem_Khan_Resume.pdf',
  email: 'ktameem2004@gmail.com',
  location: 'Bengaluru, India',
  github: 'https://github.com/khantameem29',
  linkedin: 'https://www.linkedin.com/in/tameemkhan29',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  paragraphs: [
    "I'm a Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning, with a strong focus on backend engineering.",
    'Most of my hands-on work is in Go: designing microservices, building REST APIs, connecting services through event-driven messaging, and shipping them in Docker containers backed by PostgreSQL. I care about clean service boundaries, reliable APIs and systems that scale predictably.',
    'Alongside backend work, I build AI-powered applications with LangChain, LangGraph and retrieval-augmented generation, bringing intelligence into software that people actually use.',
  ],
  focus: [
    { title: 'Backend Engineering', text: 'Go microservices, REST APIs and event-driven services.' },
    { title: 'Scalable Systems', text: 'Containerized, observable services built to grow.' },
    { title: 'AI Applications', text: 'LLM workflows with LangChain, LangGraph and RAG.' },
  ],
}

export type SkillKey =
  | 'go' | 'python' | 'java' | 'javascript'
  | 'rest' | 'microservices' | 'node' | 'rabbitmq'
  | 'postgres' | 'mongodb' | 'redis'
  | 'docker' | 'compose' | 'git' | 'github' | 'prometheus'
  | 'langchain' | 'langgraph' | 'faiss' | 'huggingface' | 'rag'

export type SkillGroup = { title: string; blurb: string; items: { name: string; icon: SkillKey }[] }

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    blurb: 'Languages I build with.',
    items: [
      { name: 'Go', icon: 'go' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'Service design, APIs and inter-service communication.',
    items: [
      { name: 'REST APIs', icon: 'rest' },
      { name: 'Microservices', icon: 'microservices' },
      { name: 'Node.js', icon: 'node' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
    ],
  },
  {
    title: 'Databases',
    blurb: 'Relational, document and in-memory stores.',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
  {
    title: 'DevOps & Tools',
    blurb: 'Containers, version control and observability.',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'compose' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Prometheus', icon: 'prometheus' },
    ],
  },
  {
    title: 'AI / ML',
    blurb: 'LLM-powered and retrieval-based applications.',
    items: [
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'FAISS', icon: 'faiss' },
      { name: 'HuggingFace', icon: 'huggingface' },
      { name: 'RAG', icon: 'rag' },
    ],
  },
]

export type Project = {
  title: string
  tagline: string
  description: string
  highlights: string[]
  tech: string[]
  visual: 'kanban' | 'finance' | 'services' | 'ai'
  /** Optional screenshot in /public (e.g. '/images/projects/collabxx-app.webp'). When set, it replaces the generated preview. */
  image?: string
  github?: string
  live?: string
  api?: string
  /** Shown in place of buttons when there are no public links. */
  note?: string
}

/** A single self-contained page walking through the projects with screenshots. */
export const showcaseUrl = 'https://khantameem29.github.io/project-showcase/'

export const projects: Project[] = [
  {
    title: 'AI Career Mentor',
    tagline: 'RAG-powered career gap analysis',
    description:
      'Upload a resume and name any target role: the mentor matches the role with hybrid semantic search, scores the skill gaps and builds a week-by-week learning plan with curated resources.',
    highlights: ['Hybrid retrieval (embeddings + skill overlap): 86% top-1, 100% top-2 role accuracy on an eval set', 'LangGraph workflow with parallel branches, live progress over Server-Sent Events', 'Live demo runs fully in the browser with transformers.js; resumes never leave the device'],
    tech: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'FAISS', 'Gemini', 'Docker'],
    visual: 'ai',
    image: '/images/projects/ai-career-mentor-app.webp',
    github: 'https://github.com/khantameem29/ai-career-mentor',
    live: '/ai-career-mentor/',
  },
  {
    title: 'Collabxx',
    tagline: 'Student project collaboration hub',
    description:
      'A full-stack collaboration platform that connects people and keeps team projects in one place: create projects, manage tasks and collaborate with teammates in real time.',
    highlights: ['Drag-and-drop Kanban with priorities, assignees and due dates', 'Real-time chat with typing indicators via Socket.io', 'Hackathons with team submissions, judge scoring and a live leaderboard'],
    tech: ['React', 'Vite', 'Node.js', 'Express', 'Socket.io', 'JWT'],
    visual: 'kanban',
    image: '/images/projects/collabxx-app.webp',
    github: 'https://github.com/khantameem29/Collabxx',
    live: '/collabxx/',
  },
  {
    title: 'Finora',
    tagline: 'Finance habit tracker',
    description:
      'A fintech application that helps users track spending and build saving discipline, with a health score, spending personality and personalised tips from its own REST API.',
    highlights: ['Financial health score, cash-flow charts and a spending heat map', 'Spending personality, personalised tips and over-budget alerts', 'Habit streaks, budgets, savings goals and bank CSV import'],
    tech: ['React', 'Node.js', 'Express', 'REST API', 'JWT', 'Recharts'],
    visual: 'finance',
    image: '/images/projects/finora-app.webp',
    github: 'https://github.com/khantameem29/finora',
    live: '/finora/',
  },
]

export const experience = [
  {
    role: 'Software Engineer Intern (Backend)',
    company: 'Kaaslabs Automation (OPC) Private Limited',
    period: 'Jan 2026 – May 2026',
    certificate: 'https://drive.google.com/file/d/1T9fti75tfClwOBGJ6Tzmzwg6Ll1gDsm0/view?usp=drivesdk',
    showArchitecture: true,
    summary:
      'Worked on the backend of PadosMe, a proximity-based outreach, sales and marketing platform built from 20+ microservices, mostly in Go, that talk through a RabbitMQ event bus.',
    points: [
      'Designed and developed the Catalogue, Rating and Analytics microservices in Go.',
      'Integrated the seller-side Catalogue service (MongoDB) with the front end through REST endpoints and with other services through RabbitMQ, working closely with the front-end team.',
      'Built REST APIs for orders, payments, notifications and ledger services.',
      'Designed event-driven communication between services using RabbitMQ.',
      'Improved the CI/CD pipeline so changes ship once their GitHub pull request is approved.',
      'Containerized microservices with Docker and added monitoring and tracing with Prometheus, OpenTelemetry and Jaeger.',
      'Applied SOLID principles, the actor model and interface-based design to keep services clean and maintainable.',
    ],
    tech: ['Go', 'REST APIs', 'Microservices', 'RabbitMQ', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'CI/CD', 'Prometheus', 'OpenTelemetry', 'Jaeger'],
  },
]

/** Simplified, public-safe view of the PadosMe platform: domains and tech only (no ports or internals). */
export const padosmeArchitecture = {
  clients: ['Android & iOS apps', 'Web portal', 'Seller dashboard', 'Sales app'],
  domains: [
    { name: 'Identity & Access', services: [{ name: 'Authentication' }, { name: 'Verification' }] },
    { name: 'Users & Sellers', services: [{ name: 'User profiles' }, { name: 'Sellers' }, { name: 'Ratings', mine: true }] },
    { name: 'Search & Discovery', services: [{ name: 'Search' }, { name: 'Query processing' }, { name: 'AI service' }, { name: 'Indexing' }, { name: 'Discovery' }] },
    { name: 'Commerce', services: [{ name: 'Catalogue', mine: true }, { name: 'Payments' }, { name: 'Subscriptions' }, { name: 'Wallet' }, { name: 'Coupons' }, { name: 'Ledger' }] },
    { name: 'Engagement', services: [{ name: 'Channels' }, { name: 'Notifications' }, { name: 'SMS' }] },
    { name: 'Platform', services: [{ name: 'Analytics', mine: true }, { name: 'Location' }, { name: 'Config' }] },
  ],
  bus: { name: 'RabbitMQ event bus', detail: 'Async events between services over topic exchanges' },
  stores: [
    { name: 'PostgreSQL', detail: 'A database per service' },
    { name: 'Redis', detail: 'Cache · geo · search · streams' },
    { name: 'MongoDB', detail: 'Catalogue & discovery' },
  ],
}

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  school: 'Presidency University, Bengaluru',
  period: '2022 – 2026',
}

export const certifications: { title: string; issuer: string; status?: string }[] = [
  { title: 'AI Engineer Course', issuer: 'TuteDude', status: 'In progress' },
  { title: 'DSA Skill Assessment', issuer: 'Scaler' },
]
