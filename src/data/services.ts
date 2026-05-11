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
  imageUrl?: string;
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
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(156,39,176,0.85)' },
    imageUrl: '/images/services/app-dev.png',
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
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(101,216,196,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=640&h=480',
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
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(0,200,83,0.75)' },
    imageUrl: 'https://images.unsplash.com/photo-1551808831-ce13f8450ef8?auto=format&fit=crop&q=80&w=640&h=480',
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
    accent: { from: 'rgba(156,39,176,0.95)', to: 'rgba(33,150,243,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=640&h=480',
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
    accent: { from: 'rgba(0,200,83,0.95)', to: 'rgba(33,150,243,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=640&h=480',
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
    subSections: [
      {
        title: 'AI-Driven Business Intelligence',
        body: 'Artificial Intelligence is no longer aspirational — it\'s actionable. We architect AI solutions that process complex data, uncover hidden insights, and enable intelligent decisions at scale. Whether you\'re enhancing customer interactions or fine-tuning operations, our AI systems are designed to think ahead.',
        bullets: [
          'Decision automation frameworks',
          'Conversational AI and smart assistants',
          'Insight engines tailored to business outcomes',
        ],
      },
      {
        title: 'Adaptive Machine Learning Solutions',
        body: 'We design learning systems that evolve with your data. Our machine learning models aren\'t just trained — they\'re tuned to continuously reflect the dynamic realities of your customers, markets, and internal processes.',
        bullets: [
          'Predictive and behavioral modeling',
          'Dynamic risk scoring engines',
          'Recommendation and personalization logic',
          'Forecasting systems linked to real-world triggers',
        ],
      },
      {
        title: 'Generative AI Applications',
        body: 'We enable businesses to move from automation to creation. Leveraging cutting-edge generative models, we develop tools that produce content, code, and structured knowledge — tailored entirely to your brand voice and operational context.',
        bullets: [
          'Intelligent document and content generation',
          'AI-led product descriptions and summaries',
          'Auto-generated dashboards, narratives, and UI wireframes',
          'Secure, domain-specific GPT model integration',
        ],
      },
      {
        title: 'Robotic Process Engineering (RPA)',
        body: 'RPA at our core isn\'t just about cutting time — it\'s about designing bots that understand context. Our solutions automate structured tasks across legacy systems and cloud environments, orchestrating workflows with precision and auditability.',
        bullets: [
          'High-volume data reconciliations',
          'Cross-platform process syncing',
          'Complex form processing and compliance reporting',
          'Assisted automation (attended + unattended bots)',
        ],
      },
    ],
    accent: { from: 'rgba(255,152,0,0.95)', to: 'rgba(156,39,176,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=640&h=480',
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
    subSections: [
      {
        title: 'Search Engine Optimization (SEO)',
        body: 'Optimize your website for search engines and drive organic traffic. We focus on technical SEO, on-page optimization, keyword strategies, and content improvements that convert.',
      },
      {
        title: 'Pay-Per-Click (PPC) Advertising',
        body: 'Maximize ROI with targeted ad campaigns on Google Ads, Meta (Facebook/Instagram), and LinkedIn. We handle everything from strategy to A/B testing and performance reporting.',
      },
      {
        title: 'Social Media Marketing',
        body: 'Engage your audience where they live online. We create and manage social media campaigns that build community and brand loyalty across platforms.',
      },
      {
        title: 'Email Marketing & Automation',
        body: 'Convert leads and retain customers with personalized email campaigns, automation workflows, and performance tracking.',
      },
      {
        title: 'Content Strategy & Creation',
        body: 'From blog posts to video scripts and infographics, we create compelling content that speaks to your audience and supports SEO and brand goals.',
      },
      {
        title: 'Analytics & Reporting',
        body: 'Every click counts. We provide real-time dashboards and actionable insights to continuously improve your campaigns.',
      },
    ],
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(33,150,243,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=640&h=480',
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
    subSections: [
      {
        title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
        body: 'Identify security gaps before attackers do. Our VAPT services uncover potential vulnerabilities in your infrastructure, applications, and endpoints.',
      },
      {
        title: 'Security Consulting & Risk Assessment',
        body: 'Understand your threat landscape and get actionable insights with our detailed security audits, risk assessments, and compliance gap analysis.',
      },
      {
        title: 'Network & Endpoint Security',
        body: 'Deploy and manage advanced threat protection tools, firewalls, and endpoint security systems to defend your network perimeter and internal assets.',
      },
      {
        title: 'Compliance & Data Privacy (GDPR, HIPAA, ISO 27001, SOC 2)',
        body: 'We help you navigate and meet regulatory requirements with audit-ready documentation, process alignment, and staff training.',
      },
      {
        title: 'Security Operations Center (SOC) & Managed Services',
        body: '24/7 monitoring, threat detection, and incident response through our Managed SOC — ideal for businesses seeking continuous protection without building an in-house team.',
      },
      {
        title: 'Cloud Security',
        body: 'Secure your AWS, Azure, or GCP environments with architecture reviews, IAM policy assessments, and data protection best practices.',
      },
    ],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(156,39,176,0.6)' },
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=640&h=480',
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
    subSections: [
      {
        title: 'User Research & Strategy',
        body: 'We begin with a deep dive into your audience — gathering insights through interviews, surveys, and analytics. This guides our approach and ensures we solve real user problems.',
      },
      {
        title: 'UX Architecture & Flows',
        body: 'We structure your app or website for clarity and efficiency, mapping out user journeys and interactions to create intuitive, frustration-free experiences.',
      },
      {
        title: 'Interface Design (UI)',
        body: 'With a keen eye for detail, we design interfaces that reflect your brand, engage your audience, and adapt seamlessly across devices.',
      },
      {
        title: 'Mobile Experience Design',
        body: 'From native mobile apps to cross-platform solutions, we specialize in designing responsive, gesture-friendly mobile interfaces that feel natural and fast.',
      },
      {
        title: 'User Testing & Feedback Loops',
        body: 'Before development begins, we validate concepts through user testing and prototyping to reduce guesswork and enhance usability.',
      },
      {
        title: 'Design Systems & Guidelines',
        body: 'We create scalable UI frameworks and component libraries that promote design consistency and speed up development for multi-product environments.',
      },
    ],
    accent: { from: 'rgba(156,39,176,0.95)', to: 'rgba(101,216,196,0.85)' },
    imageUrl: '/images/services/ui-ux.png',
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
    subSections: [
      {
        title: 'Functional & Manual Testing',
        body: 'Thorough scenario-based testing across use cases, platforms, and roles. We identify edge cases, UX breaks, and logic flaws through structured and exploratory testing.',
      },
      {
        title: 'Automation Testing',
        body: 'Accelerate regression and sanity checks with custom-built test automation frameworks using tools like Selenium, Cypress, Playwright, and Appium.',
      },
      {
        title: 'CI/CD & Test Pipeline Integration',
        body: 'We tightly integrate test automation with your CI/CD workflows using Jenkins, GitHub Actions, Azure DevOps, and others — enabling continuous testing and real-time feedback.',
      },
      {
        title: 'API & Integration Testing',
        body: 'Ensure reliable data flow and system communication using tools like Postman, REST Assured, and SoapUI — all scriptable and CI-compatible.',
      },
      {
        title: 'Cross-Browser & Mobile Testing',
        body: 'Test across real devices, operating systems, and browsers using platforms like BrowserStack, Sauce Labs, and Kobiton for guaranteed compatibility.',
      },
      {
        title: 'Performance, Load & Security Testing',
        body: 'Simulate traffic, detect bottlenecks, and test application resilience under pressure using tools like JMeter, Gatling, and Burp Suite.',
      },
      {
        title: 'Test Management & Jira Integration',
        body: 'We ensure full traceability of requirements → test cases → defects by integrating test tools directly with Jira.',
        bullets: [
          'Zephyr for Jira, Xray, QMetry, TestRail, PractiTest',
          'Epics/Stories ↔ Test Cases traceability',
          'Test Runs ↔ Bugs/Defects linkage',
          'Custom dashboards and traceability matrices within Jira',
        ],
      },
    ],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(255,152,0,0.85)' },
    imageUrl: '/images/services/qa.png',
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
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(0,200,83,0.85)' },
    imageUrl: '/images/services/devops.png',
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
    accent: { from: 'rgba(255,152,0,0.95)', to: 'rgba(33,150,243,0.85)' },
    imageUrl: 'https://images.unsplash.com/photo-1522071823991-b99c22303d9d?auto=format&fit=crop&q=80&w=640&h=480',
  },
];

export const technologiesData = [
  {
    category: 'Programming & Development Frameworks',
    description:
      'Modern development stacks include .NET 7/8, Java 21, Node.js, React, Angular, and Spring Boot for scalable, high-performance applications. Emerging trends also include Kotlin Multiplatform, Python 3.12+, and Next.js 14.',
    icon: '⚙️',
    accent: { from: 'rgba(33,150,243,0.4)', to: 'rgba(101,216,196,0.2)' },
  },
  {
    category: 'Cloud & DevOps Technologies',
    description:
      'Cloud platforms like AWS, Azure, and GCP lead the way with tools like Kubernetes, Docker, and Helm for scalable deployments. IaC with Terraform, CI/CD using ArgoCD, GitOps, and serverless models are widely adopted.',
    icon: '☁️',
    accent: { from: 'rgba(101,216,196,0.4)', to: 'rgba(0,200,83,0.2)' },
  },
  {
    category: 'AI, Data & Automation',
    description:
      'AI technologies such as OpenAI, LangChain, and TensorFlow power modern automation and intelligence-driven apps. Data platforms like Apache Spark, Snowflake, and tools for MLOps and AutoML are gaining traction.',
    icon: '🤖',
    accent: { from: 'rgba(255,152,0,0.4)', to: 'rgba(156,39,176,0.2)' },
  },
  {
    category: 'Database & Backend Technologies',
    description:
      'SQL (PostgreSQL) and NoSQL (MongoDB, Redis) databases support structured and flexible data storage. GraphQL APIs, edge computing, and data lakehouse platforms are also evolving rapidly.',
    icon: '🗄️',
    accent: { from: 'rgba(156,39,176,0.4)', to: 'rgba(33,150,243,0.2)' },
  },
  {
    category: 'Agile & Project Tools',
    description:
      'SCRUM, KANBAN, Jira, and Confluence streamline project management and team collaboration. Widely used in Agile-based software development life cycles.',
    icon: '📋',
    accent: { from: 'rgba(33,150,243,0.4)', to: 'rgba(255,152,0,0.2)' },
  },
  {
    category: 'Legacy & Low-Code Modernization',
    description:
      'Mainframe modernization and hybrid cloud transitions are helping enterprises move from legacy systems. Low-code/no-code platforms like PowerApps and OutSystems speed up development.',
    icon: '🔄',
    accent: { from: 'rgba(101,216,196,0.4)', to: 'rgba(156,39,176,0.2)' },
  },
];
