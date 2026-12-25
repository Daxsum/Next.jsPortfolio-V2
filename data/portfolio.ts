// Single source of truth for portfolio content. Mirrors Kalab_Tenadeg_CV.pdf.

export const profile = {
  name: 'Kalab Tenadeg',
  title: 'Technical Lead & Software Engineer',
  focus: 'AI integration · Full-stack · DevOps',
  location: 'Addis Ababa, Ethiopia',
  email: 'kalabtenadeg@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/kalabtenadeg/',
  github: 'https://github.com/Daxsum',
  years: '5+',
  status: 'Technical Lead at Playstream · Integration Expert at ePay',
  summary:
    'I build AI-powered products, backend APIs and high-traffic platforms: telecom value-added services used by more than 10 million people, payment and banking systems, and national health software. I also run the infrastructure they live on, from Linux and Docker to CI/CD and multi-cloud.',
}

export interface Metric {
  value: string
  label: string
  context: string
  stack: string
}

export const metrics: Metric[] = [
  {
    value: '10M+',
    label: 'users reached',
    context: 'Ethio Telecom value-added services',
    stack: 'USSD · SMS · mobile web',
  },
  {
    value: '1M+',
    label: 'daily users',
    context: 'High-traffic VAS platforms at Playstream',
    stack: 'React · Node.js · Python',
  },
  {
    value: '3',
    label: 'AI products shipped',
    context: 'Brixa, FillMate and Eisler',
    stack: 'OpenAI · Claude · MCP',
  },
  {
    value: '1 mo',
    label: 'concept to live',
    context: 'First version of Brixa.io',
    stack: 'Next.js · Postgres · CI/CD',
  },
  {
    value: '-20%',
    label: 'response time',
    context: 'Query tuning on LDAN, Ministry of Health',
    stack: 'TypeScript · Node.js',
  },
  {
    value: '3',
    label: 'telecom partners integrated',
    context: 'Telebirr, Ethio Telecom and Orange',
    stack: 'REST · partner APIs',
  },
]

export interface Experience {
  company: string
  role: string
  period: string
  location: string
  summary: string
  bullets: string[]
  stack?: string[]
  href?: string
}

export const experience: Experience[] = [
  {
    company: 'Playstream Interactive',
    role: 'Technical Lead',
    period: 'Jun 2026 – Present',
    location: 'Addis Ababa',
    summary: 'Leading engineering on telecom VAS and consumer platforms with 1M+ daily users.',
    bullets: [
      'Promoted to Technical Lead after a year as Full-Stack Engineer (May 2025 – May 2026).',
      'Built web applications and VAS platforms (USSD, SMS, mobile web) with React, Node.js and Python.',
      'Integrated APIs with Telebirr, Ethio Telecom and Orange, working directly with partner technical teams.',
      'Maintained high-traffic services with more than 1 million daily users.',
      'Integrated AI models and automation pipelines, including AI-powered monitoring and predictive logging, to reduce manual work and downtime.',
    ],
    stack: ['React', 'Node.js', 'Python', 'USSD', 'SMS', 'AI monitoring'],
  },
  {
    company: 'ePay',
    role: 'Integration Expert',
    period: 'Jul 2026 – Present',
    location: 'Addis Ababa',
    summary: 'Integrations for a financial technology platform and payment gateway.',
    bullets: [
      "Work on integrations for ePay's financial technology platform and payment gateway: online checkout, QR, payment links and POS, connected to telebirr, CBE Birr and banks.",
    ],
    stack: ['Payments', 'REST APIs', 'Fintech'],
    href: 'https://epayethiopia.com/',
  },
  {
    company: 'Brixa.io',
    role: 'Founder',
    period: 'Oct 2025 – Present',
    location: 'Remote',
    summary: 'AI app builder that turns plain language into full-stack apps.',
    bullets: [
      'Turns plain-language descriptions into full-stack React and Next.js applications.',
      'Built end to end: architecture, frontend, backend, database and deployment pipelines.',
      'Took the first version from concept to live in one month and onboarded early users.',
    ],
    stack: ['Next.js', 'React', 'LLMs', 'PostgreSQL', 'CI/CD'],
    href: 'https://brixa.io/',
  },
  {
    company: 'Genshifter Technologies',
    role: 'DevOps Engineer',
    period: 'Jun 2024 – Dec 2024',
    location: 'Addis Ababa',
    summary: 'CI/CD, infrastructure as code and multi-cloud operations.',
    bullets: [
      'Built and maintained CI/CD pipelines and automated provisioning with Terraform, Ansible and CloudFormation.',
      'Managed AWS, Azure and GCP environments with Docker and Kubernetes.',
      'Set up monitoring, logging and alerting to track performance and resolve production incidents.',
    ],
    stack: ['Terraform', 'Ansible', 'Kubernetes', 'AWS', 'Azure', 'GCP'],
    href: 'https://www.genshifter.com/',
  },
  {
    company: 'Africa Technology PLC',
    role: 'Full-Stack Engineer',
    period: 'Jun 2023 – May 2024',
    location: 'Addis Ababa',
    summary: 'Self-hosted directions API and tooling for ride-hailing and delivery.',
    bullets: [
      'Built a self-hosted directions API for ride-hailing and delivery applications.',
      'Developed Node.js REST APIs and React interfaces; automated deployment with Jenkins.',
      'Reviewed code, mentored junior developers and resolved critical production issues.',
    ],
    stack: ['Node.js', 'React', 'Jenkins', 'Maps / routing'],
  },
  {
    company: 'Hoski Media',
    role: 'Full-Stack Developer',
    period: 'Jan 2023 – Jun 2023',
    location: 'Remote (Canada)',
    summary: 'Booking and consultancy platforms for international clients.',
    bullets: [
      'Built a booking platform for FlyDining and the GovAssist travel consultancy website with payment integration.',
      'Optimised database queries and caching; gathered requirements directly from international stakeholders.',
    ],
    stack: ['React', 'Payments', 'Caching'],
    href: 'https://hoski.ca/',
  },
  {
    company: 'Orange Digital Center',
    role: 'Trainee Full-Stack Developer',
    period: 'Sep 2022 – Dec 2022',
    location: 'Addis Ababa',
    summary: 'LDAN, the national healthcare crowdfunding system.',
    bullets: [
      'Developed TypeScript components for LDAN with senior engineers and helped implement Node.js microservices.',
      'Optimised database queries, cutting response time by 20%.',
    ],
    stack: ['TypeScript', 'Node.js', 'Microservices'],
  },
  {
    company: 'Afrofigure Event',
    role: 'Full-Stack Developer',
    period: 'Jan 2020 – Aug 2022',
    location: 'Addis Ababa',
    summary: 'Internal company management software.',
    bullets: [
      'Led development of internal company management software.',
      'Wrote 100+ unit tests, documented technical specifications and provided Tier 2 support for 4+ systems.',
    ],
    stack: ['Full-stack', 'Unit testing', 'Support'],
  },
]

export interface Project {
  name: string
  tag: string
  description: string
  chips: string[]
  href?: string
}

export const aiProducts: Project[] = [
  {
    name: 'Brixa.io',
    tag: 'Founder · Live',
    description:
      'AI app builder. Describe a product in plain language and get a working full-stack React and Next.js application. Concept to live in one month.',
    chips: ['Next.js', 'LLMs', 'PostgreSQL', 'CI/CD'],
    href: 'https://brixa.io/',
  },
  {
    name: 'FillMate',
    tag: 'Builder · Chrome extension',
    description:
      "AI form filler. Reads job applications, grant portals and visa forms, drafts answers from your profile and resume, and fills them in only after you approve.",
    chips: ['Chrome Extension', 'LLMs', 'TypeScript'],
    href: 'https://fillmate.et/',
  },
  {
    name: 'Eisler',
    tag: 'Builder · AI hardware',
    description:
      'AI circuit and PCB designer. From a plain-language description it designs the circuit, simulates it, and produces a circuit board and a 3D-printable case.',
    chips: ['LLMs', 'Simulation', 'PCB', '3D'],
    href: 'https://eisler.io/',
  },
]

export const clientProjects: Project[] = [
  {
    name: 'ePay Ethiopia',
    tag: 'Fintech · Integrations',
    description:
      'Payment gateway that turns any device into a payment terminal: online checkout, QR, payment links, POS and SoftPOS, connected to telebirr, CBE Birr and banks.',
    chips: ['Payments', 'REST APIs', 'Integrations'],
    href: 'https://epayethiopia.com/',
  },
  {
    name: 'Remytel',
    tag: 'Telecom · Payments',
    description:
      'Send airtime to any Ethiopian mobile number. Fast, secure top-up for the diaspora.',
    chips: ['Airtime top-up', 'Payments', 'Telecom APIs'],
    href: 'https://remytel.com/',
  },
  {
    name: 'Victory Play',
    tag: 'Consumer · Telecom VAS',
    description:
      'Consumer play platform for Ethiopian mobile users, built on the VAS stack that serves Playstream audiences.',
    chips: ['VAS', 'Mobile web', 'High traffic'],
    href: 'https://victoryplay.et/',
  },
  {
    name: 'HealthByte',
    tag: 'Health-tech',
    description:
      'Health software platform with secure, role-based access for clinical teams and clinic operations.',
    chips: ['Healthcare', 'Auth', 'Full-stack'],
    href: 'https://healthbyte.co/auth',
  },
  {
    name: 'FlyDining',
    tag: 'Hoski Media · Booking',
    description:
      'Booking platform for FlyDining, dining tables suspended 160 ft in the air. Guests pick a city and reserve; franchise and partnership enquiries run through the same site.',
    chips: ['Booking', 'Payments', 'Caching'],
    href: 'https://flydining.com/',
  },
  {
    name: 'Hoski Media',
    tag: 'Agency · Remote (Canada)',
    description:
      'Canadian digital agency I built client platforms with remotely, including FlyDining and GovAssist.',
    chips: ['Agency', 'Web platforms'],
    href: 'https://hoski.ca/',
  },
  {
    name: 'Genshifter Technologies',
    tag: 'Company site · DevOps',
    description:
      'Website for Genshifter Technologies, where I also ran DevOps: CI/CD, Terraform and AWS / Azure / GCP environments.',
    chips: ['Website', 'Terraform', 'Kubernetes'],
    href: 'https://www.genshifter.com/',
  },
  {
    name: 'Carmel Engineering',
    tag: 'Company site',
    description: 'Company website for Carmel Engineering PLC, an Ethiopian engineering firm.',
    chips: ['Website', 'CMS'],
    href: 'https://carmelengineering.et/',
  },
  {
    name: 'Highlight Tradings',
    tag: 'Company site',
    description:
      'Company profile for a multi-sector Ethiopian group: Telebirr wallet services, vehicle import, solar energy, packaging and coffee export.',
    chips: ['Next.js', 'Tailwind CSS'],
    href: 'https://highlighttradings.com/',
  },
]

export const systemsWork: Project[] = [
  {
    name: 'Ethio Telecom VAS',
    tag: 'Telecom · 10M+ users',
    description: 'Value-added telecom services (USSD, SMS, mobile web) used by more than 10 million people.',
    chips: ['USSD', 'SMS', 'High traffic'],
  },
  {
    name: 'LDAN',
    tag: 'Ministry of Health',
    description: 'National healthcare crowdfunding management system for the Ethiopian Ministry of Health.',
    chips: ['TypeScript', 'Node.js', 'Microservices'],
  },
  {
    name: 'Awash Bank loyalty',
    tag: 'Banking',
    description: 'Customer loyalty platform for Awash Bank.',
    chips: ['Banking', 'Loyalty', 'APIs'],
  },
  {
    name: 'Clinic management system',
    tag: 'Health',
    description: 'Software for managing day-to-day clinic operations.',
    chips: ['Healthcare', 'Full-stack'],
  },
]

export const services = [
  {
    title: 'AI product engineering',
    body: 'LLM features that do real work, not demos: agents, tool use over MCP, retrieval with embeddings, and the guardrails around them. Three AI products of my own in production.',
    tags: ['OpenAI', 'Claude', 'MCP', 'LangChain'],
  },
  {
    title: 'Payments & telecom integration',
    body: 'Connecting products to the rails people actually pay with in Ethiopia: Telebirr, CBE Birr, Ethio Telecom and Orange, plus USSD and SMS flows that hold up at millions of users.',
    tags: ['Payments', 'Telecom', 'USSD', 'SMS'],
  },
  {
    title: 'Full-stack platforms',
    body: 'From database schema to the last pixel: Next.js and React frontends on Node.js, Django or Express APIs, built to be changed safely a year later.',
    tags: ['Next.js', 'Node.js', 'Django', 'PostgreSQL'],
  },
  {
    title: 'DevOps & cloud',
    body: 'CI/CD, infrastructure as code and observability across AWS, Azure, GCP and DigitalOcean, so deploys are boring and incidents are short.',
    tags: ['Docker', 'Kubernetes', 'Terraform', 'Grafana'],
  },
]

export const stack: { group: string; items: string[] }[] = [
  {
    group: 'AI / LLM',
    items: ['OpenAI API', 'Claude API', 'MCP', 'LangChain', 'Embeddings', 'TensorFlow', 'PyTorch'],
  },
  {
    group: 'Backend',
    items: ['Python', 'Django', 'Node.js', 'Express', 'REST', 'Microservices', 'Prisma'],
  },
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Figma'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  {
    group: 'DevOps & cloud',
    items: ['Linux', 'Docker', 'Kubernetes', 'Jenkins', 'Nginx', 'Terraform', 'Ansible', 'CloudFormation'],
  },
  { group: 'Cloud', items: ['AWS', 'Azure', 'GCP', 'DigitalOcean'] },
  { group: 'Monitoring', items: ['Prometheus', 'Grafana', 'ELK', 'Datadog'] },
]

export const howIWork = [
  {
    label: 'Kickoff',
    body: 'A short call to pin down the real constraint: who uses it, what breaks if it fails, and what "done" means. You get a written scope back the same week.',
  },
  {
    label: 'Communication',
    body: 'Async first. A written update at every milestone, with what shipped, what is next and anything blocking. No chasing me for status.',
  },
  {
    label: 'Delivery',
    body: 'Small, reviewable increments on a staging URL from week one, so you see progress instead of hearing about it.',
  },
  {
    label: 'Ownership',
    body: 'I own the whole path to production: code, CI/CD, infrastructure and monitoring. If it breaks at 2am, it is on me.',
  },
  {
    label: 'Handover',
    body: 'Clean repositories, documentation and runbooks, so your team can keep moving without me.',
  },
  {
    label: 'From you',
    body: 'One decision-maker, access to the systems I need, and honest feedback early. That is all it takes.',
  },
]

export const trackRecord = [
  { value: '5+ yrs', label: 'shipping production software' },
  { value: '10M+', label: 'users on platforms I built or ran' },
  { value: 'Telecom · Payments · Banking · Health', label: 'regulated, high-stakes domains' },
]

export const education = {
  degree: 'B.Sc. Electrical and Computer Engineering (Computer)',
  school: 'Addis Ababa Institute of Technology, Addis Ababa University',
  year: 'October 2023',
}

export const certifications = {
  kodekloud: [
    'Kubernetes Administrator (CKA) prep',
    'Kubernetes Application Developer (CKAD) prep',
    'Kubernetes Security Specialist (CKS) prep',
    'AWS Solutions Architect Associate prep',
    'AWS AI Practitioner prep',
    'Terraform Associate prep',
    'Jenkins Engineer',
    'GitHub Actions',
    'Ansible',
    'Docker',
    'Linux',
  ],
  other: [
    'Building an AI Agent from Scratch · Frontend Masters',
    'React and TypeScript v2 · Frontend Masters',
    'Leadership and Management · Vision Institute of Civic and Social Development (2020)',
    'Ambassador of Good Ethics · Vision Ethiopian Congress for Democracy (2020)',
  ],
}

export const languages = ['Amharic', 'English']
