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
    tagline: 'Transforming Ideas into Marketable Products',
    description:
      'Bringing a product to market is a key strategy for enhancing profits and extending a brand\'s reach for clients and businesses alike. Nevertheless, navigating the intricate process of transforming an idea into a viable, marketable product can be challenging.\n\nOur role is to assist businesses in this transformative journey, seamlessly transitioning ideas into marketable products. We provide comprehensive application development services, encompassing planning, design, and ongoing application management throughout the entire lifecycle.',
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
      'We offer comprehensive services covering the complete lifecycle of application design, integration, and administration. Whether it\'s a consumer-focused app or a transformative enterprise-class solution, our business oversees every facet of the mobile app development process – from initial inspiration and concept to delivery and ongoing support.\n\nWith over a decade of experience, our mobile app developers specialize in crafting solutions that meet market demands, enhance corporate brand identities, and drive company growth.',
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
      'Managed IT services represent a strategic approach to ensuring the reliability, cost-effectiveness, and relevance of your IT infrastructure and applications in response to evolving business needs.\n\nA Managed Service Provider (MSP) is an external entity tasked with remotely overseeing an end-IT user\'s infrastructure and applications. SMBs, charitable organizations, and government entities often engage MSPs to handle a specific set of ongoing management tasks.',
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
      'In the realm of IT, data services pertain to external services that assist clients in effectively managing their data. This term is often synonymous with "data as a service" (DaaS), referring to web-delivered services offered by cloud vendors that perform various operations on data.\n\nA diverse array of data services exists, ranging from constructing a central data center repository to aggregating data from multiple components within an architecture.',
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
      'We offer comprehensive IoT development services across various sectors and industries, enabling businesses to harness the complete potential of the Internet of Things.\n\nOur services encompass a broad spectrum, including middleware engineering, IoT data pipeline design, and the creation of sleek and functional web and mobile applications for users of interconnected systems.',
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
      'We build advanced, purpose-driven automation and intelligence layers that work seamlessly across your existing technology ecosystem. Our focus is not just on what\'s possible — but what\'s most impactful for your business.',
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
      'In today\'s digital-first world, visibility is everything. At Aanseaa tech, we offer end-to-end digital marketing services designed to boost your brand presence, generate leads, and increase revenue — all powered by strategy, creativity, and technology.\n\nWhether you\'re launching a product, scaling your business, or rebranding, our digital marketing experts help you stand out in a crowded market.',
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
      'In an era of growing digital threats, cybersecurity is not optional — it\'s essential. We offer comprehensive cybersecurity solutions that help businesses prevent breaches, mitigate risks, and ensure compliance with global standards.\n\nWhether you\'re a startup or an enterprise, our tailored cybersecurity services secure your systems, data, and operations — so you can innovate without fear.',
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
      'We don\'t just design interfaces — we craft digital journeys that feel natural, look elegant, and function flawlessly. Our UI/UX solutions focus on aligning user behavior with business objectives, ensuring every interaction adds value.\n\nFrom discovery workshops to final design handoffs, we help bring your product vision to life through human-centered design.',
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
      'In today\'s agile-driven world, software quality can\'t be an afterthought. Our technology experts provide end-to-end Quality Assurance (QA) and Test Automation services tailored to your product, tech stack, and release velocity.\n\nOur focus is on early defect detection, test coverage, and seamless integration into your development pipeline.',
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
      'Empower your company with cloud and DevOps solutions to enhance agility, reduce time to market, and improve overall efficiency.\n\nDevOps, as a software engineering methodology, synergizes seamlessly with cloud computing. In a DevOps environment, developers collaborate with various teams, including IT operations, fostering a cohesive approach. Going beyond the realms of continuous integration and continuous delivery (CI/CD), DevOps facilitates near-instantaneous deployment of cloud products and services.',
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
      'Access ready-to-deploy developers tailored to meet your project\'s specific requirements.\n\nRecognizing the myriad challenges inherent in IT projects, we offer assistance through our staff augmentation services, providing access to knowledgeable IT specialists. With our team\'s support, you can trust that your projects will be completed on time and within budget.',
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
