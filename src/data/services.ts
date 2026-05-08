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

export type ServiceData = {
  key: ServiceKey;
  title: string;
  description: string;
  badge?: string;
  bullets?: string[];
  accent: { from: string; to: string };
};

export const servicesData: ServiceData[] = [
  {
    key: 'application-development',
    title: 'Application Development',
    description: 'For a client or business, bringing a product to the market will boost profits.',
    badge: 'Application',
    bullets: [
      'Discovery & product strategy',
      'UX-first design & engineering',
      'Launch planning & support',
    ],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(156,39,176,0.85)' },
  },
  {
    key: 'mobile-web-development',
    title: 'Mobile & Web Development',
    description: 'We will help you build effective Mobile and web applications.',
    badge: 'Development',
    bullets: ['Responsive architecture', 'Performance & security', 'Smooth releases'],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(101,216,196,0.85)' },
  },
  {
    key: 'managed-services',
    title: 'Managed Services',
    description: 'We have senior level skilled people who can help your ideas to a seamless.',
    badge: 'Managed',
    bullets: ['Proactive monitoring', 'SLA-based support', 'Continuous enhancements'],
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(0,200,83,0.75)' },
  },
  {
    key: 'data-services',
    title: 'Data Services',
    description: 'In the realm of IT, data services pertain to external services that',
    badge: 'Data',
    bullets: ['Pipelines & integration', 'Analytics & reporting', 'Governance & quality'],
    accent: { from: 'rgba(156,39,176,0.95)', to: 'rgba(33,150,243,0.85)' },
  },
  {
    key: 'iot-development-services',
    title: 'IoT Development Services',
    description: 'IoT creates an interconnected network across home',
    badge: 'IoT',
    bullets: ['Device onboarding', 'Cloud dashboards', 'Integration & scaling'],
    accent: { from: 'rgba(0,200,83,0.95)', to: 'rgba(33,150,243,0.85)' },
  },
  {
    key: 'intelligent-automation-ai-services',
    title: 'Intelligent Automation & AI Services',
    description: 'We build advanced, purpose-driven',
    badge: 'AI',
    bullets: ['AI-powered workflows', 'Automation orchestration', 'Optimization & insights'],
    accent: { from: 'rgba(255,152,0,0.95)', to: 'rgba(156,39,176,0.85)' },
  },
  {
    key: 'digital-marketing-solutions',
    title: 'Digital Marketing Solutions',
    description: 'We build advanced, purpose-driven automation and intelligence layers',
    badge: 'Marketing',
    bullets: ['Campaign planning', 'Content & SEO', 'Analytics & iteration'],
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(33,150,243,0.85)' },
  },
  {
    key: 'cybersecurity-services',
    title: 'Cybersecurity Services',
    description: 'In an era of growing digital threats, cybersecurity is not optional',
    badge: 'Security',
    bullets: ['Risk assessment', 'Security engineering', 'Continuous protection'],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(0,0,0,0.2)' },
  },
  {
    key: 'ui-ux-design-services',
    title: 'UI/UX Design Services',
    description: 'We don\'t just design interfaces craft digital journeys that feel we',
    badge: 'Design',
    bullets: ['User research & UX flows', 'UI design system', 'Usability testing'],
    accent: { from: 'rgba(156,39,176,0.95)', to: 'rgba(101,216,196,0.85)' },
  },
  {
    key: 'qa-automation-services',
    title: 'QA & Automation Services',
    description: 'In today\'s agile-driven world, software quality can\'t be an afterthought',
    badge: 'QA',
    bullets: ['Test strategy', 'Automation suites', 'Quality gates in CI/CD'],
    accent: { from: 'rgba(33,150,243,0.95)', to: 'rgba(255,152,0,0.85)' },
  },
  {
    key: 'devops-cloud-services',
    title: 'DevOps and Cloud Services',
    description: 'Our DevOps engineer will help to achieve automating',
    badge: 'Cloud',
    bullets: ['CI/CD pipelines', 'Infrastructure as code', 'Reliability & scaling'],
    accent: { from: 'rgba(101,216,196,0.95)', to: 'rgba(0,200,83,0.85)' },
  },
  {
    key: 'staff-augmentation',
    title: 'Staff Augmentation',
    description: 'Technology staff augmentation model of outsourcing helps you quickly fill',
    badge: 'Teams',
    bullets: ['Dedicated specialists', 'Flexible scaling', 'Knowledge transfer'],
    accent: { from: 'rgba(255,152,0,0.95)', to: 'rgba(33,150,243,0.85)' },
  },
];

