export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  desc: string
  tech: string[]
  /** Public source link. Leave out when the code is not public. */
  link?: string
  /** Shown instead of a link when there is no public source, e.g. 'Private repository'. */
  linkNote?: string
  /** Secondary links, such as an earlier version of the project. */
  relatedLinks?: ProjectLink[]
  /** Screenshot path. Leave out when there is none; the card shows a plain panel instead. */
  imageSrc?: string
  imageAlt?: string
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
    desc: 'Standalone AI coding agent, first written in Python and since rewritten in Rust as a roughly 6 MB build with no runtime dependency. Works with OpenAI-compatible hosted or local models, and pairs filesystem and shell tools with streaming responses and multi-step tool execution.',
    tech: ['Rust', 'OpenAI-compatible API', 'Python (original)'],
    link: 'https://github.com/jaggerjack61/RustHarness',
    relatedLinks: [{ label: 'Original Python version', href: 'https://github.com/jaggerjack61/Harness' }],
    imageSrc: 'images/projects/RustHarness.png',
    imageAlt: 'Harness in a terminal finding, reading and editing a Rust config file, then running cargo test and summarising the change',
  },
  {
    title: 'Ziva',
    desc: 'AI worksite safety platform, co-built for the 2026 EconetAI Hackathon, where it took first place. Powered by Caimex, it turns plain-English safety rules into monitoring workflows, uses vision to flag violations, and includes Site Twins and ShiftMate.',
    tech: ['Caimex', 'Computer vision'],
    linkNote: 'Private repository',
    imageSrc: 'images/projects/Ziva.png',
    imageAlt: 'Ziva Site Twins demo: a 3D model of a synthetic underground drive with safety zones, beside a list of critical findings such as removed ground support and an unprotected open hole',
  },
  {
    title: 'FirefoxAgent',
    desc: 'Firefox extension for controlling the browser in natural language. Connects to a user-configured OpenAI-compatible model and carries out workflows across multiple tabs.',
    tech: ['TypeScript', 'React', 'Firefox extension'],
    link: 'https://github.com/jaggerjack61/FirefoxAgent',
    imageSrc: 'images/projects/FirefoxAgent.jpg',
    imageAlt: 'FirefoxAgent chat panel comparing pricing plans read from two open browser tabs',
  },
  {
    title: 'OpenCode Mobile',
    desc: 'MIT-licensed Android client for OpenCode Go. Streaming chat across multiple models, web search with citations, and attachments, secured with the Android Keystore and with no analytics.',
    tech: ['Kotlin', 'Jetpack Compose', 'Android'],
    link: 'https://github.com/jaggerjack61/OpenCodeMobile',
    imageSrc: 'images/projects/OpenCodeMobile.png',
    imageAlt: 'OpenCode Mobile chat screen with a streamed Kotlin answer, model picker and message box',
  },
  {
    title: 'RustSSH',
    desc: 'Native SSH client for Windows, macOS and Linux that brings a terminal, an SFTP file explorer and a remote editor together in one app.',
    tech: ['Rust', 'iced', 'SSH', 'SFTP'],
    link: 'https://github.com/jaggerjack61/RustSSHClient',
    imageSrc: 'images/projects/RustSSH.png',
    imageAlt: 'RustSSH window with a remote file explorer, a live terminal session and a file transfer queue',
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
  Harness: 'AI coding agent',
  Ziva: 'AI worksite safety',
  FirefoxAgent: 'Browser agent',
  'OpenCode Mobile': 'Android application',
  RustSSH: 'Desktop application',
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

export type Certification = {
  title: string
  issuer: string
  /** Badge image path. Leave out when there is none; a neutral icon is shown instead. */
  badge?: string
  /** Alt text when the image is an issuer logo rather than the credential's own badge. */
  badgeAlt?: string
  /** Month and year, as shown on the credential, e.g. 'Dec 2025'. */
  issued?: string
  expires?: string
}

export const certifications: Certification[] = [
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
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'AWS',
    badge: 'images/badges/aws-certified-cloud-practitioner-clf-02.png',
    issued: 'Dec 2025',
    expires: 'Dec 2028',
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
  {
    title: 'OCI AI Foundations Associate',
    issuer: 'Oracle',
    badge: 'images/badges/oracle.png',
    badgeAlt: 'Oracle logo',
    issued: 'Oct 2025',
  },
  {
    title: 'PHP Fundamentals',
    issuer: 'Sololearn',
    badge: 'images/badges/sololearn.jpg',
    badgeAlt: 'Sololearn logo',
    issued: 'Jul 2018',
  },
  {
    title: 'Python Core',
    issuer: 'Sololearn',
    badge: 'images/badges/sololearn.jpg',
    badgeAlt: 'Sololearn logo',
    issued: 'Jul 2018',
  },
  {
    title: 'Electronic Data Processing',
    issuer: 'Higher Education Examinations Council',
    issued: 'Dec 2012',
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
