export type Project = {
  title: string
  desc: string
  tech: string[]
  link: string
  imageSrc: string
  imageAlt: string
}

export const projects: Project[] = [
  {
    title: 'MacClipboard',
    desc: 'Private clipboard manager and emoji picker for macOS. Press ⌘⇧V anywhere to recall text, links and images, then paste straight back into the app you came from. Pins, named collections, instant search, and 1,900+ searchable emoji, all stored locally in SQLite with no network access.',
    tech: ['Java 21', 'JavaFX', 'SQLite', 'JNA'],
    link: 'https://github.com/jaggerjack61/MacClipboard',
    imageSrc: 'images/projects/MacClipboard.png',
    imageAlt: 'MacClipboard popup in light and dark mode showing clipboard history, pinned items and collections',
  },
  {
    title: 'AreYouStillThere',
    desc: 'Full-stack service monitoring application. Register services, run HTTP/content checks, track incidents and uptime, and send email notifications for outages and recoveries. Uses JWT auth, Django REST backend with Celery for background checks, and a React dashboard.',
    tech: ['Django', 'React', 'Celery', 'Redis'],
    link: 'https://github.com/jaggerjack61/AreYouStillThere',
    imageSrc: 'images/projects/AreYouStillThere.png',
    imageAlt: 'AreYouStillThere service monitoring',
  },
  {
    title: 'Harness',
    desc: 'Lightweight AI agent framework that connects to any OpenAI-compatible chat model with built-in tools for reading, writing, editing files, and executing shell commands. Features streaming responses, markdown rendering, chain-of-thought reasoning, and real-time token tracking.',
    tech: ['Python', 'OpenAI API', 'CLI'],
    link: 'https://github.com/jaggerjack61/Harness.git',
    imageSrc: 'images/projects/Harness.png',
    imageAlt: 'Harness AI agent framework',
  },
  {
    title: 'Laravel ERD',
    desc: 'VS Code extension that parses Laravel migrations and Eloquent models to render interactive ER diagrams with inline editing support. Built for Laravel developers who need to visualize database schemas without leaving their editor.',
    tech: ['TypeScript', 'VS Code API', 'Laravel'],
    link: 'https://github.com/jaggerjack61/LaravelERD',
    imageSrc: 'images/projects/laravel-erd.png',
    imageAlt: 'Laravel ERD VS Code extension',
  },
  {
    title: 'SchemaField',
    desc: 'Schema-driven form builder and data capture platform with analytics dashboard. Enables teams to create dynamic forms without writing code, with real-time analytics on submissions.',
    tech: ['React', 'Django REST', 'MySQL'],
    link: 'https://github.com/jaggerjack61/SchemaField',
    imageSrc: 'images/projects/SchemaField.png',
    imageAlt: 'SchemaField platform',
  },
  {
    title: 'Database Hoarder',
    desc: 'Multi-tenant database backup automation platform with retention and replication policies. Manages backup schedules, cross-region replication, and point-in-time recovery for PostgreSQL and MySQL.',
    tech: ['Django', 'React', 'AWS'],
    link: 'https://github.com/jaggerjack61/DatabaseHoarder',
    imageSrc: 'images/projects/database-hoarder.png',
    imageAlt: 'Database Hoarder dashboard',
  },
  {
    title: 'Track My Gains',
    desc: 'Cross-platform fitness tracker with themed dashboards for workouts, weight, diet, and cycles. Built with Expo and React Native for a consistent experience across iOS and Android.',
    tech: ['Expo', 'React Native', 'Firebase'],
    link: 'https://github.com/jaggerjack61/TrackMyGains/',
    imageSrc: 'images/projects/TrackMyGains.jpg',
    imageAlt: 'Track My Gains app',
  },
  {
    title: 'Chatbot Designer API',
    desc: 'Django REST API for designing and managing WhatsApp chatbots with bulk messaging capabilities. A visual flow builder backed by a robust webhook-driven messaging system.',
    tech: ['Django', 'Python', 'WhatsApp API'],
    link: 'https://github.com/jaggerjack61/ChatbotDesignerAPI.git',
    imageSrc: 'images/projects/chatbot-designer-api.png',
    imageAlt: 'WhatsApp chatbot flow designer interface',
  },
  {
    title: 'Academic Tracker',
    desc: 'Comprehensive academic tracking system for managing students, grades, and subjects. Handles attendance, examination records, and generates report cards for institutions.',
    tech: ['Laravel', 'PHP', 'MySQL'],
    link: 'https://github.com/jaggerjack61/academic-tracker-back.git',
    imageSrc: 'images/projects/academic-tracker-backend.png',
    imageAlt: 'Academic Tracker backend',
  },
  {
    title: 'NSSA Paynow Bot',
    desc: 'WhatsApp bot for NSSA registration and payments via Paynow integration. Citizens can check contributions, register dependents, and initiate payments without visiting an office.',
    tech: ['Laravel', 'PHP', 'Paynow'],
    link: 'https://github.com/jaggerjack61/NSSA_Paynow.git',
    imageSrc: 'images/projects/nssa-paynow-bot.jpg',
    imageAlt: 'NSSA registration and payment conversation',
  },
]

export const orderedProjects = [...projects].sort(
  (a, b) => Number(b.title === 'Harness') - Number(a.title === 'Harness'),
)
export const categories: Record<string, string> = {
  Harness: 'AI agent framework',
  MacClipboard: 'macOS utility',
  AreYouStillThere: 'Observability',
  'Laravel ERD': 'Developer tooling',
  SchemaField: 'Data platform',
  'Database Hoarder': 'Cloud infrastructure',
  'Track My Gains': 'Mobile application',
  'Chatbot Designer API': 'Conversational systems',
  'Academic Tracker': 'Education platform',
  'NSSA Paynow Bot': 'Messaging & payments',
}

export const profileImage = 'images/profile_pic.png'
export const focusAreas = [
  'AI systems and agent tooling',
  'Scalable APIs and workflow automation',
  'Cloud infrastructure and deployment',
  'End-to-end product engineering',
]

export const coreStack = [
  'Python',
  'OpenAI API',
  'Django',
  'Laravel',
  'Vue',
  'React',
  'Terraform',
  'AWS',
  'OCI',
]

export const awards = [
  { title: 'EconetAI Hackerthon · First Place', year: '2026' },
  { title: 'Presidential Innovation Award', year: '2023' },
  { title: 'ZESA Risk Awards · Innovation in ICT', year: '2024' },
  { title: 'HIT Book Prize · Best Capstone Design', year: '2023' },
]

export const certifications = [
  {
    title: 'LFS250: Kubernetes and Cloud Native Essentials',
    issuer: 'The Linux Foundation',
    badge: 'images/badges/lfs250-kubernetes-and-cloud-native-essentials.png',
  },
  {
    title: 'AWS Solutions Architect Associate',
    issuer: 'AWS',
    badge: 'images/badges/aws-certified-solutions-architect-associate-saa-c03.png',
  },
  {
    title: 'HashiCorp Terraform Associate',
    issuer: 'HashiCorp',
    badge: 'images/badges/hashicorp-certified-terraform-associate.png',
  },
  {
    title: 'OCI Developer Professional',
    issuer: 'Oracle',
    badge: 'images/badges/oracle-cloud-infrastructure-developer-professional.png',
  },
  {
    title: 'OCI Foundations Associate',
    issuer: 'Oracle',
    badge: 'images/badges/oracle-cloud-infrastructure-foundations-associate.png',
  },
  {
    title: 'OCI Data Platform Foundations',
    issuer: 'Oracle',
    badge: 'images/badges/oracle-data-platform-foundations-associate.png',
  },
]

export type Experience = {
  role: string
  company: string
  period: string
  description: string[]
  current?: boolean
  logo?: string
}

export const experiences: Experience[] = [
  {
    role: 'AI Engineer',
    company: 'Econet Wireless',
    period: 'Jul 2026 - Present',
    description: [
      'Building Yamurai, a conversational voice agent that answers and resolves customer queries on live phone calls through the IVR channel, reducing reliance on human call-centre agents for routine enquiries.',
      'Designed the retrieval-augmented generation (RAG) pipeline — ingesting, chunking, and embedding product, tariff, and support knowledge — so the agent grounds every answer in approved company content.',
      'Integrated and orchestrated large language models for real-time spoken dialogue, balancing response quality against the tight latency budget of a live call.',
    ],
    current: true,
    logo: 'images/companies/econet-wireless.png',
  },
  {
    role: 'Senior Software Engineer',
    company: 'ZETDC (Zimbabwe Electricity Transmission and Distribution Company)',
    period: '2024 - Jun 2026',
    logo: 'images/companies/zetdc.png',
    description: [
      'Converted Excel-based electricity trading and risk management into a production-grade web application.',
      'Designed backend services and REST APIs for data validation, reporting, and auditability.',
      'Integrated AI-driven analytics for historical energy and trading datasets.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'LADS Africa',
    period: '2021 - 2023',
    logo: 'images/companies/lads-africa.png',
    description: [
      'Developed and maintained modules for a cloud-based ERP system used by multiple City and Rural District Councils.',
      'Built a Laravel-based POS analytics dashboard on AWS for real-time sales and cash-flow monitoring.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Freelance / Contract',
    period: '2017 - 2023',
    description: [
      'Built a WhatsApp Cloud API chatbot for the National Social Security Authority (NSSA).',
      "Co-developed Pahukama, one of Zimbabwe's largest online supermarkets.",
    ],
  },
]

export const email = 'jarai.samuel@gmail.com'
export const phone = '+263 77 536 1584'
export const github = 'https://github.com/jaggerjack61'
export const linkedin = 'https://linkedin.com/in/samuel-jarai'

export const contacts = [
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'Phone', value: phone, href: `tel:${phone.replace(/\s+/g, '')}` },
  { label: 'GitHub', value: 'github.com/jaggerjack61', href: github },
  { label: 'LinkedIn', value: 'linkedin.com/in/samuel-jarai', href: linkedin },
]
