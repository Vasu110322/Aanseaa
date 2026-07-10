export type ServiceKey =
  | 'application-development'
  | 'mobile-web-development'
  | 'managed-services'
  | 'data-services'
  | 'iot-development-services'
  | 'intelligent-automation-ai-services'
  | 'digital-marketing-solutions'
  | 'cybersecurity-services'
  | 'ui-ux-design-services'
  | 'qa-automation-services'
  | 'devops-cloud-services'
  | 'staff-augmentation';

export type SubSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type ServiceData = {
  key: ServiceKey;
  title: string;
  tagline?: string;
  description: string;
  badge?: string;
  bullets?: string[];
  subSections?: SubSection[];
  accent: { from: string; to: string };
};

// Standardized color tokens
const V = {
  v1: "#007CC4", // Brand Blue
  v2: "#66B6E5", // Light Blue
  v3: "#0063A6", // Medium-Dark Blue
  v4: "#89CAF0", // Pastel Blue
};

export const servicesData: ServiceData[] = [
  {
    key: 'application-development',
    title: 'Custom Application Development',
    tagline: 'Transforming Ideas into Market-Ready Products',
    description:
      'We transform your ideas into scalable, market-ready applications with end-to-end development—from strategy and design to deployment and ongoing support.',
    badge: 'Application',
    bullets: [
      'Discovery & product strategy',
      'UX-first design & engineering',
      'Full lifecycle application management',
      'Launch planning & ongoing support',
    ],
    accent: { from: V.v1, to: V.v3 },
  },
  {
    key: 'mobile-web-development',
    title: 'Mobile & Web Application Development',
    tagline: 'Complete Lifecycle App Design, Integration & Administration',
    description:
      'Delivering end-to-end mobile and web application development, from concept and design to deployment and ongoing support, with scalable solutions tailored to business needs.',
    badge: 'Development',
    bullets: [
      'Responsive native iOS & Android apps',
      'Cross-platform & Progressive Web Apps',
      'Performance & security hardening',
      'Seamless CI/CD releases',
    ],
    accent: { from: V.v2, to: V.v4 },
  },
  {
    key: 'managed-services',
    title: 'Managed Services',
    tagline: 'Strategic IT Reliability, Cost-Effectiveness & Agility',
    description:
      'End-to-end managed services that ensure your IT infrastructure remains secure, scalable, and high-performing through continuous monitoring, maintenance, and expert management.',
    badge: 'Managed',
    bullets: [
      'Network & infrastructure management',
      'Proactive monitoring & alerting',
      'SLA-based support tiers',
      'Security measures & compliance',
    ],
    accent: { from: V.v3, to: V.v1 },
  },
  {
    key: 'data-services',
    title: 'Data Services',
    tagline: 'Empowering Businesses with Intelligent Data Management',
    description:
      'Providing scalable data solutions that simplify data management, improve accessibility, and empower organizations with actionable insights for smarter decisions.',
    badge: 'Data',
    bullets: [
      'Central data repository design',
      'Data pipeline & integration',
      'Analytics, reporting & governance',
      'Scalable DaaS on cloud platforms',
    ],
    accent: { from: V.v4, to: V.v2 },
  },
  {
    key: 'iot-development-services',
    title: 'IoT Development Services',
    tagline: 'Harnessing the Complete Potential of the Internet of Things',
    description:
      'Building scalable IoT solutions that integrate smart devices, automate processes, and deliver secure, data-driven experiences across industries.',
    badge: 'IoT',
    bullets: [
      'Middleware engineering & IoT pipelines',
      'Device onboarding & management',
      'Web & mobile apps for connected systems',
      'Integration & cloud scaling',
    ],
    accent: { from: V.v1, to: V.v4 },
  },
  {
    key: 'intelligent-automation-ai-services',
    title: 'Intelligent Automation & AI Services',
    tagline: 'Advanced, Purpose-Driven Automation and Intelligence Layers',
    description:
      'Empowering businesses with intelligent automation and AI solutions that optimize workflows, reduce manual effort, and drive innovation at scale.',
    badge: 'AI',
    bullets: [
      'AI-driven business intelligence',
      'Adaptive machine learning solutions',
      'Generative AI applications',
      'Robotic Process Engineering (RPA)',
    ],
    accent: { from: V.v3, to: V.v2 },
  },
  {
    key: 'digital-marketing-solutions',
    title: 'Digital Marketing Solutions',
    tagline: 'Drive Results with Data-Driven Digital Marketing',
    description:
      'Delivering data-driven digital marketing solutions that strengthen brand visibility, generate qualified leads, and accelerate business growth across digital channels.',
    badge: 'Marketing',
    bullets: [
      'Search Engine Optimization (SEO)',
      'Pay-Per-Click (PPC) Advertising',
      'Social Media Marketing',
      'Email Marketing & Automation',
    ],
    accent: { from: V.v2, to: V.v1 },
  },
  {
    key: 'cybersecurity-services',
    title: 'Cybersecurity Services',
    tagline: 'Protect What Matters Most – Your Data, People, and Reputation',
    description:
      'Advanced cybersecurity solutions designed to protect systems, secure digital assets, and minimize cyber risks through proactive threat detection and continuous protection.',
    badge: 'Security',
    bullets: [
      'Vulnerability Assessment & Penetration Testing (VAPT)',
      'Security Consulting & Risk Assessment',
      'Network & Endpoint Security',
      'Compliance: GDPR, HIPAA, ISO 27001, SOC 2',
    ],
    accent: { from: V.v1, to: V.v3 },
  },
  {
    key: 'ui-ux-design-services',
    title: 'UI/UX Design Services',
    tagline: 'Intuitive Design. Exceptional Experience. Real Results.',
    description:
      'Crafting intuitive UI/UX solutions that enhance user experiences, improve usability, and transform ideas into seamless digital products.',
    badge: 'Design',
    bullets: [
      'User Research & Strategy',
      'UX Architecture & Flows',
      'Interface Design (UI)',
      'Mobile Experience Design',
    ],
    accent: { from: V.v4, to: V.v1 },
  },
  {
    key: 'qa-automation-services',
    title: 'QA & Automation Services',
    tagline: 'Build Faster. Test Smarter. Deliver Quality at Scale.',
    description:
      'Scalable QA and test automation services that strengthen software performance, reduce release risks, and support faster, more confident deployments.',
    badge: 'QA',
    bullets: [
      'Functional & Manual Testing',
      'Automation Testing (Selenium, Cypress, Playwright)',
      'CI/CD & Test Pipeline Integration',
      'Performance, Load & Security Testing',
    ],
    accent: { from: V.v3, to: V.v1 },
  },
  {
    key: 'devops-cloud-services',
    title: 'DevOps and Cloud Services',
    tagline: 'Enhance Agility, Reduce Time to Market & Improve Efficiency',
    description:
      'Accelerating digital transformation with cloud and DevOps services that enhance collaboration, automate workflows, and ensure reliable software delivery.',
    badge: 'Cloud',
    bullets: [
      'CI/CD pipeline design & automation',
      'Infrastructure as Code (Terraform, Helm)',
      'Kubernetes & container orchestration',
      'Reliability engineering & scaling',
    ],
    accent: { from: V.v1, to: V.v2 },
  },
  {
    key: 'staff-augmentation',
    title: 'Staff Augmentation',
    tagline: 'Access Ready-to-Deploy Developers for Your Project',
    description:
      'Flexible staff augmentation services that connect your business with experienced technology professionals to scale teams and deliver projects efficiently.',
    badge: 'Teams',
    bullets: [
      'Dedicated software development specialists',
      'Business research & scrum mastering',
      'Quality assurance professionals',
      'Flexible scaling & knowledge transfer',
    ],
    accent: { from: V.v2, to: V.v3 },
  },
];

export const technologiesData = [
  {
    category: 'Programming & Development Frameworks',
    description:
      'Modern development stacks include .NET 7/8, Java 21, Node.js, React, Angular, and Spring Boot for scalable, high-performance applications. Emerging trends also include Kotlin Multiplatform, Python 3.12+, and Next.js 14.',
    icon: '⚙️',
    accent: { from: V.v1, to: V.v3 },
  },
  {
    category: 'Cloud & DevOps Technologies',
    description:
      'Cloud platforms like AWS, Azure, and GCP lead the way with tools like Kubernetes, Docker, and Helm for scalable deployments. IaC with Terraform, CI/CD using ArgoCD, GitOps, and serverless models are widely adopted.',
    icon: '☁️',
    accent: { from: V.v2, to: V.v4 },
  },
  {
    category: 'AI, Data & Automation',
    description:
      'AI technologies such as OpenAI, LangChain, and TensorFlow power modern automation and intelligence-driven apps. Data platforms like Apache Spark, Snowflake, and tools for MLOps and AutoML are gaining traction.',
    icon: '🤖',
    accent: { from: V.v3, to: V.v2 },
  },
  {
    category: 'Database & Backend Technologies',
    description:
      'SQL (PostgreSQL) and NoSQL (MongoDB, Redis) databases support structured and flexible data storage. GraphQL APIs, edge computing, and data lakehouse platforms are also evolving rapidly.',
    icon: '🗄️',
    accent: { from: V.v4, to: V.v1 },
  },
  {
    category: 'Agile & Project Tools',
    description:
      'SCRUM, KANBAN, Jira, and Confluence streamline project management and team collaboration. Widely used in Agile-based software development life cycles.',
    icon: '📋',
    accent: { from: V.v1, to: V.v4 },
  },
  {
    category: 'Legacy & Low-Code Modernization',
    description:
      'Mainframe modernization and hybrid cloud transitions are helping enterprises move from legacy systems. Low-code/no-code platforms like PowerApps and OutSystems speed up development.',
    icon: '🔄',
    accent: { from: V.v2, to: V.v3 },
  },
];
