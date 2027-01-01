import type { DrawerContent } from '@/store/useSceneStore';

export interface ChapterMeta {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'hero', index: '01', label: 'Purpose', shortLabel: 'Hero' },
  { id: 'approach', index: '02', label: 'Engineering', shortLabel: 'Approach' },
  { id: 'capabilities', index: '03', label: 'Capabilities', shortLabel: 'Services' },
  { id: 'industries', index: '04', label: 'Industries', shortLabel: 'Sectors' },
  { id: 'ai-planning', index: '05', label: 'AI Automation', shortLabel: 'AI Plan' },
  { id: 'integrations', index: '06', label: 'Ecosystem', shortLabel: 'Delivery' },
  { id: 'stack', index: '07', label: 'Expertise', shortLabel: 'Connect' },
];

export const HERO_CONTENT = {
  eyebrow: 'Software · Cloud · AI Engineering',
  headlineLine1: 'Software for the way',
  headlineLine2: 'your business works',
  subcopy:
    'Custom websites, software, mobile apps, and AI systems for growing businesses. InfiniteSol connects the platforms, information, and everyday tasks your teams depend on.',
  primaryCta: 'Start a conversation',
  secondaryCta: 'Explore capabilities',
};

export const APPROACH_CONTENT = {
  eyebrow: 'Purpose-built engineering',
  heading: 'Make the work easier to get done',
  paragraphs: [
    'When staff re-enter the same information, approvals stall or tools do not fit the process, the cost shows up in everyday work. We start with those details: who is involved, what they need to do and where the current system gets in the way.',
    'The next step might be a custom application, an integration or a clearer customer experience. We agree the priorities and a useful first scope around your users, existing systems and budget.',
  ],
  outcomes: [
    {
      index: '01',
      title: 'Reduce repetitive steps',
      detail: 'Remove manual handoffs and duplicate data entry across teams.',
    },
    {
      index: '02',
      title: 'Connect existing systems',
      detail: 'Keep records synchronized across the tools your staff already trust.',
    },
    {
      index: '03',
      title: 'Ship a practical first release',
      detail: 'Turn a product idea into a reviewable, working milestone fast.',
    },
    {
      index: '04',
      title: 'Clarify key tasks',
      detail: 'Make critical actions obvious for both internal staff and customers.',
    },
  ],
};

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  accent: string;
  icon: 'layers' | 'sparkles' | 'globe' | 'smartphone' | 'trending' | 'brain';
  drawer: DrawerContent;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'software-erp',
    index: '01',
    title: 'Custom software & ERP',
    shortTag: 'CORE SYSTEMS',
    description:
      'Applications for business rules, operational records, approvals and reporting.',
    accent: '#6E56FF',
    icon: 'layers',
    drawer: {
      eyebrow: 'Software Engineering & ERP',
      title: 'Software that fits the way your team works',
      summary:
        'Connect business rules, approvals and information in one custom application. Start with the tasks your team needs to complete and the limits of the tools you use today.',
      bullets: [
        'Repeated handoffs between people or teams',
        'Business rules that do not fit standard off-the-shelf software',
        'Bringing operational records, approvals and reporting into one place',
        'Turning a product idea into clear technical architecture',
      ],
      accent: '#6E56FF',
      emailSubject: 'Custom Software & ERP enquiry',
      extraSections: [
        {
          heading: 'Delivery rhythm',
          text: 'We move through Discover → Define → Develop → Refine, keeping scope, dependencies and review checkpoints visible early.',
        },
        {
          heading: 'Core technologies',
          text: '.NET Core, Java Spring, Node.js, Python, PHP/MVC, PostgreSQL, SQL Server, MongoDB, React & Next.js.',
        },
      ],
    },
  },
  {
    id: 'product-ux',
    index: '02',
    title: 'Product design & UX',
    shortTag: 'INTERFACE CRAFT',
    description:
      'User journeys, interface patterns and prototypes shaped around real tasks.',
    accent: '#9D8CFF',
    icon: 'sparkles',
    drawer: {
      eyebrow: 'Product Design & UX/UI',
      title: 'Make every step easier to understand',
      summary:
        'User journeys, interface systems, wireframes and interactive prototypes shaped directly around how your staff and customers actually work.',
      bullets: [
        'Information architecture and multi-role workflow mapping',
        'Interactive prototypes validated before engineering begins',
        'Accessible, cohesive design systems built for web and mobile',
        'Branding and business website design aligned with your offer',
      ],
      accent: '#9D8CFF',
      emailSubject: 'UX/UI Design enquiry',
    },
  },
  {
    id: 'web-apps',
    index: '03',
    title: 'Web applications',
    shortTag: 'PLATFORMS',
    description:
      'Customer portals and staff workspaces that connect users with the right information.',
    accent: '#22F0D8',
    icon: 'globe',
    drawer: {
      eyebrow: 'Web Application Engineering',
      title: 'Web applications built around real tasks',
      summary:
        'Responsive customer portals, SaaS platforms and internal operational dashboards engineered for speed, clear permissions and reliable integrations.',
      bullets: [
        'Customer self-service portals and role-based workspaces',
        'API-driven architectures connecting ERP, CRM and data layers',
        'Modern frontend frameworks: Next.js, React, Vue.js & Angular',
        'Performance, accessibility and SEO considerations built in',
      ],
      accent: '#22F0D8',
      emailSubject: 'Web Application enquiry',
    },
  },
  {
    id: 'mobile-apps',
    index: '04',
    title: 'Mobile applications',
    shortTag: 'IOS & ANDROID',
    description:
      'iOS and Android experiences with device, connectivity and API needs considered together.',
    accent: '#3BC9F5',
    icon: 'smartphone',
    drawer: {
      eyebrow: 'Mobile Engineering',
      title: 'Make the important task work on mobile',
      summary:
        'Native and cross-platform iOS and Android apps planned around real device capabilities, offline/connectivity behavior and dependable backend APIs.',
      bullets: [
        'React Native & Flutter cross-platform delivery',
        'Native Swift (iOS) and Kotlin (Android) engineering',
        'Secure API sync, push notifications and field-ready workflows',
        'Legacy Xamarin support and migration planning',
      ],
      accent: '#3BC9F5',
      emailSubject: 'Mobile Application enquiry',
    },
  },
  {
    id: 'marketing-seo',
    index: '05',
    title: 'Digital marketing & SEO',
    shortTag: 'GROWTH',
    description:
      'Search, paid campaigns and social content planned around your audience and offer.',
    accent: '#FF7A45',
    icon: 'trending',
    drawer: {
      eyebrow: 'Growth, SEO & Brand',
      title: 'Connect your offer with the right audience',
      summary:
        'Technical search optimization, performance campaigns and social media strategy built around clear positioning and measurable audience intent.',
      bullets: [
        'Technical SEO, structured data and content architecture',
        'Paid acquisition (PPC) and campaign measurement',
        'Social media strategy aligned with product launches',
        'Brand identity systems that make your business easier to recognise',
      ],
      accent: '#FF7A45',
      emailSubject: 'Digital Marketing & SEO enquiry',
    },
  },
  {
    id: 'ai-automation',
    index: '06',
    title: 'AI & intelligent automation',
    shortTag: 'INTELLIGENCE',
    description:
      'Chatbots, document processing and focused automation with clear human review points.',
    accent: '#C084FC',
    icon: 'brain',
    drawer: {
      eyebrow: 'AI, IoT & Analytics',
      title: 'Give automation a useful job',
      summary:
        'Build chatbots, document workflows and AI-supported reporting around a specific task. Data access, evaluation and human review are part of the plan from the start.',
      bullets: [
        'Website, WhatsApp and voice-enabled conversational assistants',
        'Workflow routing and AI business process automation',
        'Intelligent document processing turned into structured data',
        'LLM integrations (Claude, Gemini, OpenAI) with human-in-the-loop review',
      ],
      accent: '#C084FC',
      emailSubject: 'AI & Automation enquiry',
    },
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  accent: string;
  highlights: string[];
  drawer: DrawerContent;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'logistics',
    index: '01',
    title: 'Logistics & Supply Chain',
    shortTitle: 'Logistics',
    description:
      'Coordinate dispatch, shipment information and operational handoffs across the systems teams already use.',
    image: '/images/industry-logistics.jpg',
    accent: '#22F0D8',
    highlights: ['Dispatch coordination', 'Shipment visibility', 'ERP/WMS bridges'],
    drawer: {
      eyebrow: 'Logistics & Supply Chain',
      title: 'Operational clarity from warehouse floor to last mile',
      summary:
        'Bring dispatch, inventory updates, shipment tracking and exception workflows together across warehouse teams, carriers and customer portals.',
      bullets: [
        'Dispatch scheduling and last-mile tracking interfaces',
        'Shipment milestone notifications and exception escalation',
        'API integrations connecting ERP, WMS and carrier systems',
        'Operational dashboards for bottlenecks and turnaround timing',
      ],
      accent: '#22F0D8',
      emailSubject: 'Logistics & Supply Chain project',
    },
  },
  {
    id: 'healthtech',
    index: '02',
    title: 'HealthTech',
    shortTitle: 'HealthTech',
    description:
      'Connect patient journeys, care-team workflows and information access with the right privacy and access requirements.',
    image: '/images/industry-healthtech.webp',
    accent: '#3BC9F5',
    highlights: ['Patient journeys', 'Care-team portals', 'Role-based privacy'],
    drawer: {
      eyebrow: 'HealthTech',
      title: 'Connected healthcare systems built for trust and compliance',
      summary:
        'Streamline appointment workflows, clinical handoffs and secure patient information access while designing confidentiality and role permissions from day one.',
      bullets: [
        'Patient onboarding, scheduling and follow-up portals',
        'Care-team coordination and internal handoff workspaces',
        'Strict role-based access control and audit trail planning',
        'System integrations connecting clinical tools and analytics',
      ],
      accent: '#3BC9F5',
      emailSubject: 'HealthTech software project',
    },
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'E-Commerce & Retail',
    shortTitle: 'E-Commerce',
    description:
      'Bring storefronts, product information, orders and stock updates into a more coherent customer experience.',
    image: '/images/industry-ecommerce.jpg',
    accent: '#FF7A45',
    highlights: ['Unified storefronts', 'Order & stock sync', 'Conversion UX'],
    drawer: {
      eyebrow: 'E-Commerce & Retail',
      title: 'High-conversion storefronts and unified retail systems',
      summary:
        'Align storefront performance, catalog management, checkout UX and real-time order/inventory updates across online and operational channels.',
      bullets: [
        'Custom storefronts and headless Shopify / API integrations',
        'Product catalog, pricing and multi-location stock synchronization',
        'Order tracking, returns and customer support automation',
        'Search, merchandising and technical SEO optimization',
      ],
      accent: '#FF7A45',
      emailSubject: 'E-Commerce & Retail project',
    },
  },
  {
    id: 'fintech',
    index: '04',
    title: 'FinTech & Banking',
    shortTitle: 'FinTech',
    description:
      'Shape financial applications around secure access, clear customer journeys and dependable service workflows.',
    image: '/images/industry-fintech.webp',
    accent: '#6E56FF',
    highlights: ['Secure onboarding', 'Payment workflows', 'Audit & anomaly alerts'],
    drawer: {
      eyebrow: 'FinTech & Banking',
      title: 'Resilient, compliant software for financial innovation',
      summary:
        'Financial applications handle sensitive records and important transaction flows. We begin by understanding users, review steps, system interfaces and security expectations.',
      bullets: [
        'Digital banking and customer onboarding portals',
        'Lending workflows and decision-support tools',
        'Payment gateway and multi-currency settlement integrations',
        'AI-powered fraud detection and transaction anomaly alerts',
        'Compliance reporting workflows and audit trails',
      ],
      accent: '#6E56FF',
      emailSubject: 'FinTech & Banking project',
    },
  },
  {
    id: 'edtech',
    index: '05',
    title: 'EdTech & E-Learning',
    shortTitle: 'EdTech',
    description:
      'Make learning content, course administration and learner progress easier to manage across devices.',
    image: '/images/industry-edtech.jpg',
    accent: '#C084FC',
    highlights: ['Course platforms', 'Learner progress', 'Cross-device access'],
    drawer: {
      eyebrow: 'EdTech & E-Learning',
      title: 'Engaging digital learning platforms engineered for scale',
      summary:
        'Design intuitive classrooms, content libraries and administrative dashboards that help educators teach and learners track progress effortlessly.',
      bullets: [
        'Interactive LMS portals across desktop, tablet and mobile',
        'Course authoring, cohort management and assessment workflows',
        'Learner progress tracking and reporting analytics',
        'AI-assisted tutoring and content search with review guardrails',
      ],
      accent: '#C084FC',
      emailSubject: 'EdTech & E-Learning project',
    },
  },
  {
    id: 'telecom',
    index: '06',
    title: 'Telecom & Networks',
    shortTitle: 'Telecom',
    description:
      'Plan subscriber services and the operational connections behind provisioning, support and billing.',
    image: '/images/industry-telecom.jpg',
    accent: '#8E7AFF',
    highlights: ['Provisioning flows', 'Subscriber portals', 'Billing integrations'],
    drawer: {
      eyebrow: 'Telecom & Networks',
      title: 'High-concurrency infrastructure for modern telecom networks',
      summary:
        'Connect subscriber portals, provisioning queues, support operations and billing systems with architectures built for reliability and clear operational visibility.',
      bullets: [
        'Subscriber self-service apps and plan management',
        'Provisioning orchestration and network alert workflows',
        'Support escalation portals with conversational assistants',
        'Billing integration and operational analytics dashboards',
      ],
      accent: '#8E7AFF',
      emailSubject: 'Telecom & Networks project',
    },
  },
];

export const AI_STAGES = [
  {
    step: '01',
    title: 'Business Challenge',
    description:
      'Identify the task, the people involved and the result that would make a difference.',
  },
  {
    step: '02',
    title: 'AI Assessment',
    description:
      'Review data quality, system access and where human judgment is needed.',
  },
  {
    step: '03',
    title: 'Prototype',
    description:
      'Try a focused approach and evaluate it against representative examples.',
  },
  {
    step: '04',
    title: 'Integration',
    description:
      'Connect the agreed solution with its data sources and working process.',
  },
  {
    step: '05',
    title: 'Deployment',
    description:
      'Plan access, monitoring, release responsibilities and a route for exceptions.',
  },
  {
    step: '06',
    title: 'Optimization',
    description:
      'Review the results and decide which refinements are worth making.',
  },
];

export const INTEGRATIONS = [
  { name: 'Salesforce', logo: '/brand-png/salesforce.png' },
  { name: 'SAP', logo: '/brand-png/sap.png' },
  { name: 'Oracle', logo: '/brand-png/oracle.png' },
  { name: 'Microsoft', logo: '/brand-png/microsoft.png' },
  { name: 'HubSpot', logo: '/brand-png/hubspot.png' },
  { name: 'Slack', logo: '/brand-png/slack.png' },
  { name: 'Google', logo: '/brand-png/google.png' },
  { name: 'AWS', logo: '/brand-png/amazonaws.png' },
  { name: 'Azure', logo: '/brand-png/azure.png' },
  { name: 'Snowflake', logo: '/brand-png/snowflake.png' },
  { name: 'Zoho', logo: '/brand-png/zoho.png' },
  { name: 'ServiceNow', logo: '/brand-png/servicenow.png' },
  { name: 'Shopify', logo: '/brand-png/shopify.png' },
  { name: 'WhatsApp', logo: '/brand-png/whatsapp.png' },
];

export const DELIVERY_STAGES = [
  {
    step: '01',
    shortLabel: 'INCEPTION',
    title: 'Intent & specs',
    description:
      'Clarify goals, compliance scope, data privacy boundaries and testable acceptance criteria into structured specs before code begins.',
    points: [
      'Goals & outcomes',
      'Risk & compliance scope',
      'Acceptance criteria',
      'Structured specs',
      'Data privacy boundaries',
    ],
  },
  {
    step: '02',
    shortLabel: 'ARCHITECTURE',
    title: 'Context & design',
    description:
      'Define ADRs, typed API contracts, threat models and scoped system boundaries shared by engineers and agents.',
    points: [
      'ADRs & decisions',
      'Typed API contracts',
      'Threat modeling',
      'System boundaries',
      'Shared agent context',
    ],
  },
  {
    step: '03',
    shortLabel: 'SECURITY',
    title: 'Security & guardrails',
    description:
      'Enforce bounded task scopes, least-privilege tool access, secret isolation, review gates and explicit human sign-off.',
    points: [
      'Bounded task scopes',
      'Least-privilege tools',
      'Secret & data isolation',
      'Code review gates',
      'Human sign-off',
    ],
  },
  {
    step: '04',
    shortLabel: 'BUILD',
    title: 'Build & verification',
    description:
      'Implement rapidly with AI coding agents backed by automated unit, type, integration, SAST and dependency security checks.',
    points: [
      'AI coding agents',
      'Unit & integration tests',
      'Static & type checks',
      'SAST & dependency scans',
      'Security verification',
    ],
  },
  {
    step: '05',
    shortLabel: 'RELEASE',
    title: 'Release & telemetry',
    description:
      'Ship via staged rollouts with living docs, audit logs, live monitoring and production feedback guiding the next cycle.',
    points: [
      'Staged rollouts',
      'Living documentation',
      'Audit logs & monitoring',
      'Runtime telemetry',
      'Feedback-led iteration',
    ],
  },
];

export interface TechSkill {
  name: string;
  logo: string;
  summary: string;
  focus: string[];
}

export interface TechCategory {
  id: string;
  label: string;
  accent: string;
  skills: TechSkill[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'web',
    label: 'Web',
    accent: '#6E56FF',
    skills: [
      {
        name: 'Next.js',
        logo: '/brand-png/nextdotjs.png',
        summary: 'SEO-first SSR platforms, portals and fast full-stack web apps.',
        focus: ['App Router & SSR', 'Core Web Vitals', 'API routes & Edge'],
      },
      {
        name: 'React',
        logo: '/brand-png/react.png',
        summary: 'Interactive dashboards, design systems and stateful product UIs.',
        focus: ['Component systems', 'Performance tuning', 'TypeScript state'],
      },
      {
        name: 'Node.js',
        logo: '/brand-png/nodedotjs.png',
        summary: 'Scalable APIs, real-time services and integration middleware.',
        focus: ['REST & GraphQL', 'WebSockets', 'Event-driven services'],
      },
      {
        name: 'Python',
        logo: '/brand-png/python.png',
        summary: 'Backend services, automation pipelines and AI-enabled products.',
        focus: ['FastAPI & Django', 'Data pipelines', 'LLM orchestration'],
      },
      {
        name: 'Java',
        logo: '/brand-png/java.png',
        summary: 'Resilient enterprise services, Spring Boot microservices and transactions.',
        focus: ['Spring Boot', 'Microservices', 'High-throughput backends'],
      },
      {
        name: '.NET',
        logo: '/brand-png/dotnet.png',
        summary: 'Enterprise .NET Core platforms, internal systems and Azure integrations.',
        focus: ['.NET Core APIs', 'SQL Server', 'Legacy modernization'],
      },
      {
        name: 'Angular',
        logo: '/brand-png/angular.png',
        summary: 'Structured enterprise web apps and complex multi-role portals.',
        focus: ['Typed enterprise UI', 'RxJS workflows', 'Form-heavy ops apps'],
      },
      {
        name: 'Vue.js',
        logo: '/brand-png/vue.png',
        summary: 'Clean, maintainable web interfaces and progressive platform upgrades.',
        focus: ['Modular UI', 'State management', 'Fast prototyping'],
      },
      {
        name: 'PHP / MVC',
        logo: '/brand-png/php.png',
        summary: 'Modern MVC applications, Laravel backends and legacy maintenance.',
        focus: ['Laravel & Symfony', 'CMS integrations', 'System upgrades'],
      },
      {
        name: 'Playwright QA',
        logo: '/brand-png/playwright.png',
        summary: 'Automated end-to-end testing and reliable release regression checks.',
        focus: ['Cross-browser E2E', 'CI test pipelines', 'Visual verification'],
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    accent: '#3BC9F5',
    skills: [
      {
        name: 'React Native',
        logo: '/brand-png/react.png',
        summary: 'Cross-platform iOS and Android apps sharing core product logic.',
        focus: ['iOS & Android parity', 'Native bridges', 'API synchronization'],
      },
      {
        name: 'Flutter',
        logo: '/brand-png/flutter.png',
        summary: 'Expressive, smooth multi-platform mobile apps from one codebase.',
        focus: ['Custom motion UI', 'Offline caching', 'Store release prep'],
      },
      {
        name: 'iOS / Swift',
        logo: '/brand-png/swift.png',
        summary: 'Native Apple experiences tailored to device capabilities and UX.',
        focus: ['Swift & SwiftUI', 'Device APIs', 'App Store delivery'],
      },
      {
        name: 'Android / Kotlin',
        logo: '/brand-png/kotlin.png',
        summary: 'Reliable native Android apps for customer and field operations.',
        focus: ['Kotlin architecture', 'Background sync', 'Play Store launch'],
      },
      {
        name: 'Xamarin Migration',
        logo: '/brand-png/xamarin.png',
        summary: 'Support and thoughtful migration planning for existing Xamarin apps.',
        focus: ['Maintenance audits', '.NET MAUI paths', 'Phased migration'],
      },
    ],
  },
  {
    id: 'ai-data',
    label: 'AI & Data',
    accent: '#22F0D8',
    skills: [
      {
        name: 'Claude',
        logo: '/brand-png/claude.png',
        summary: 'Production AI workflows, reasoning agents and document intelligence.',
        focus: ['Agentic workflows', 'Evaluation guardrails', 'Human review UX'],
      },
      {
        name: 'Gemini',
        logo: '/brand-png/gemini.png',
        summary: 'Multimodal AI applications across text, documents, audio and media.',
        focus: ['Multimodal RAG', 'Structured outputs', 'Live interactions'],
      },
      {
        name: 'OpenAI Codex',
        logo: '/brand-png/codex.png',
        summary: 'AI-assisted engineering tooling, automation and developer copilots.',
        focus: ['API integration', 'Code workflows', 'Scoped sandboxing'],
      },
      {
        name: 'PyTorch',
        logo: '/brand-png/pytorch.png',
        summary: 'Custom model pipelines, experimentation and production inference.',
        focus: ['Model deployment', 'Data preparation', 'Monitoring'],
      },
      {
        name: 'Power BI & BI',
        logo: '/brand-png/powerbi.png',
        summary: 'Decision-ready dashboards, ETL pipelines and unified reporting layers.',
        focus: ['Data modeling', 'KPI dashboards', 'Cross-system ETL'],
      },
      {
        name: 'Snowflake',
        logo: '/brand-png/snowflake.png',
        summary: 'Cloud data warehousing built for scalable analytics and governance.',
        focus: ['Warehouse design', 'Analytics sync', 'Access control'],
      },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & APIs',
    accent: '#FF7A45',
    skills: [
      {
        name: 'AWS',
        logo: '/brand-png/amazonaws.png',
        summary: 'Scalable cloud foundations, serverless APIs and secure production ops.',
        focus: ['Compute & ECS/EKS', 'IAM & security', 'Cost visibility'],
      },
      {
        name: 'Azure',
        logo: '/brand-png/azure.png',
        summary: 'Enterprise cloud workloads, identity integration and hybrid hosting.',
        focus: ['App Services & AKS', 'Entra ID / SSO', 'Enterprise ops'],
      },
      {
        name: 'Google Cloud',
        logo: '/brand-png/googlecloud.png',
        summary: 'Data-driven cloud platforms, Kubernetes clusters and AI services.',
        focus: ['Cloud Run & GKE', 'BigQuery & AI', 'Observability'],
      },
      {
        name: 'Docker & K8s',
        logo: '/brand-png/kubernetes.png',
        summary: 'Repeatable containerized deployments across staging and production.',
        focus: ['Container builds', 'Cluster resilience', 'Zero-downtime rollouts'],
      },
      {
        name: 'Terraform',
        logo: '/brand-png/terraform.png',
        summary: 'Infrastructure as Code for reproducible, auditable cloud environments.',
        focus: ['Reusable modules', 'Drift prevention', 'Multi-env parity'],
      },
      {
        name: 'CI/CD & APIs',
        logo: '/brand-png/githubactions.png',
        summary: 'Automated release pipelines, API gateways and microservice reliability.',
        focus: ['GitHub Actions / GitLab', 'API contracts', 'Microservices'],
      },
    ],
  },
];

export const FOUNDERS: { name: string; role: string; linkedinUrl?: string }[] = [
  {
    name: 'Maharaja Vignesh',
    role: 'CEO and Co-Founder',
    linkedinUrl: 'https://in.linkedin.com/in/maharaja-vignesh-ganesan-364444117',
  },
  {
    name: 'Saranraj',
    role: 'CTO and Co-Founder',
  },
];

export const OFFICES = [
  {
    code: 'IN-01',
    tag: 'INDIA — COIMBATORE',
    city: 'Coimbatore',
    country: 'India',
    company: 'InfiniteSol Software House',
    address: 'No. 5, Arumuga Goundanur, Coimbatore – 641010, Tamil Nadu',
    phone: '+91 88071 86799',
    phoneHref: 'tel:+918807186799',
    mapUrl: 'https://maps.google.com/?q=Arumuga+Goundanur+Coimbatore+641010+Tamil+Nadu',
  },
  {
    code: 'IN-02',
    tag: 'INDIA — BANGALORE',
    city: 'Bangalore',
    country: 'India',
    company: 'InfiniteSol Software House',
    address: '10th floor, Raheja Towers, MG Road, Bangalore 560001 Karnataka',
    phone: '+91 9606017002',
    phoneHref: 'tel:+919606017002',
    mapUrl: 'https://maps.google.com/?q=Raheja+Towers+MG+Road+Bangalore+560001+Karnataka',
  },
  {
    code: 'AE-01',
    tag: 'UAE — ABU DHABI',
    city: 'Abu Dhabi',
    country: 'United Arab Emirates',
    company: 'InfiniteSol Software House',
    address: 'Al Yasat Tower, Abu Dhabi, UAE',
    phone: '+971 56 907 1180',
    phoneHref: 'tel:+971569071180',
    mapUrl: 'https://maps.google.com/?q=Al+Yasat+Tower+Abu+Dhabi+UAE',
  },
];

export const OPEN_ROLES = [
  {
    title: 'Senior Python Engineer with AI',
    area: 'AI & Python',
    summary: 'Build Python services and AI-enabled features connecting application logic with data.',
  },
  {
    title: 'AI Solution Architect',
    area: 'AI Architecture',
    summary: 'Shape practical AI designs around system boundaries, data flows and delivery needs.',
  },
  {
    title: 'React Native Developer',
    area: 'Mobile Engineering',
    summary: 'Develop cross-platform mobile experiences connected to reliable backend APIs.',
  },
  {
    title: 'Full Stack Developer',
    area: 'Product Engineering',
    summary: 'Build end-to-end features across web interfaces, APIs and data integrations.',
  },
];

export const HOME_FAQS = [
  {
    q: 'What does InfiniteSol build?',
    a: 'InfiniteSol designs and engineers custom enterprise software, ERP systems, web and mobile applications, UX/UI design, AI & intelligent automation, data science, cloud infrastructure, DevOps, and digital marketing solutions.',
  },
  {
    q: 'Where is InfiniteSol located?',
    a: 'InfiniteSol operates from India — Coimbatore (No. 5, Arumuga Goundanur, Coimbatore – 641010, Tamil Nadu) and Bangalore (10th floor, Raheja Towers, MG Road, Bangalore 560001 Karnataka) — and UAE (Al Yasat Tower, Abu Dhabi, UAE).',
  },
  {
    q: 'What is InfiniteSol’s AI-driven development approach?',
    a: 'We combine spec-driven development, an AI-Driven Development Lifecycle (AI-DLC), and controlled multi-agent workflows — using structured specifications, typed contracts, automated verification, and explicit human engineering reviews across every release.',
  },
  {
    q: 'Which AI coding agents and IDEs does InfiniteSol work with?',
    a: 'Our engineering teams work with Cursor, Google Antigravity, Amazon Kiro, Claude Code, OpenAI Codex, and GitHub Copilot inside scoped repositories with automated type, unit, and integration checks.',
  },
  {
    q: 'Which industries does InfiniteSol serve?',
    a: 'InfiniteSol builds tailored software platforms for FinTech & Banking, HealthTech, EdTech, E-Commerce, Logistics & Supply Chain, and Telecom.',
  },
  {
    q: 'How do we start a software project with InfiniteSol?',
    a: 'Share a rough outline of your users, workflows, existing systems, and what needs to change via email at info@infinitesol.co, WhatsApp at +91 880 718 6799, or the project brief builder on the website.',
  },
];
