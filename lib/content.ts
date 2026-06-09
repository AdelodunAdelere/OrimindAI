export const LINKS = {
  whatsapp: 'https://wa.me/2348122300871',
  audit: '#audit',
  email: 'orimindai@gmail.com',
} as const

export const NAV_LINKS = [
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'ORI-CORE™️', href: '#ori-core' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
] as const

export const HERO = {
  eyebrow: '● ORI-CORE™️ ACTIVE',
  headline: 'Design intelligent systems for your business.',
  subheadline:
    'OriMind AI designs intelligent systems for real estate businesses by helping them organize properties, coordinate teams, and gain operational visibility as they grow.',
  primaryCta: 'Book a Workflow Audit',
  secondaryCta: 'Chat on WhatsApp',
} as const

export const PROBLEM = {
  heading: ['Most businesses don\'t have a people problem.', 'They have a systems problem.'],
  body: 'Disconnected workflows, manual follow-ups, and repetitive tasks create bottlenecks that slow everything down. More effort does not fix a broken process. Better systems do.',
  emphasize: ['systems problem', 'Better systems do.'],
} as const

export const WHAT_WE_DO = {
  heading: 'What OriMind AI Does',
  items: [
    {
      index: '01',
      title: 'Systems Design',
      body: 'We build structured workflows that keep operations organized and easy to manage.',
      icon: 'layers',
    },
    {
      index: '02',
      title: 'Automation',
      body: 'We reduce repetitive work with intelligent automation that saves time and improves consistency.',
      icon: 'zap',
    },
    {
      index: '03',
      title: 'Operational Infrastructure',
      body: 'We create systems that help businesses grow without adding chaos.',
      icon: 'network',
    },
  ],
} as const

export const ORI_CORE = {
  heading: 'Powered by ORI-CORE™️',
  body: 'ORI-CORE™️ is the operational framework behind every system we design. It helps businesses move from:',
  transformations: [
    { from: 'Reactive', to: 'Structured' },
    { from: 'Manual', to: 'Automated' },
    { from: 'Chaotic', to: 'Scalable' },
  ],
  closing: 'This is how OriMind AI creates systems that hold up in real business conditions.',
  cta: 'Learn More',
} as const

export const BUILT_FOR = {
  heading: 'OriMind AI is built for:',
  items: [
    'Real Estate Professionals',
    'Agencies',
    'Service Businesses',
    'Small Teams',
    'Growing Companies',
  ],
  closing: 'If your business is growing but your operations feel messy, this is for you.',
} as const

export const HOW_IT_WORKS = {
  heading: 'How It Works',
  steps: [
    {
      number: '01',
      title: 'Discovery',
      body: 'We learn how your current workflow works and where the friction is.',
    },
    {
      number: '02',
      title: 'System Mapping',
      body: 'We identify bottlenecks, gaps, and opportunities for improvement.',
    },
    {
      number: '03',
      title: 'Implementation',
      body: 'We design and deploy the right system for your business.',
    },
    {
      number: '04',
      title: 'Support',
      body: 'We stay involved to optimize, improve, and support the system after launch.',
    },
  ],
} as const

export const PRICING = {
  heading: 'Choose the right system for your team.',
  subheadline:
    'From property organization to full operations control, OriMind AI gives you a clear path forward.',
  support:
    'Every package is designed to reduce friction, improve visibility, and help your business run better.',
  tiers: [
    {
      name: 'STARTER',
      descriptor: 'Real Estate Lead & Property Management Setup',
      tagline: 'For agents and small agencies that need order fast.',
      primaryProblem: 'Property Inventory Chaos',
      solves: [
        'Scattered property photos',
        'Unorganized listings',
        'Slow response times',
        'Missed enquiries',
      ],
      includes: [
        'Property Vault Lite',
        'WhatsApp Lead Capture',
        'Lead Qualification',
        'Property Matching',
        'Agent Notifications',
        'Handover',
      ],
      bestFor: 'Independent agents and small agencies.',
      price: '₦250,000 setup',
      recurring: '₦75,000/month',
      cta: 'Request Starter Access',
      featured: false,
    },
    {
      name: 'GROWTH',
      descriptor: 'Agency Coordination & Lead Accountability System',
      tagline: 'For teams that need better ownership and follow-up.',
      badge: 'Most Popular',
      primaryProblem: 'Lead Ownership & Follow-Up Chaos',
      solves: [
        'Leads falling through the cracks',
        'Multiple agents contacting the same lead',
        'Missed follow-ups',
        'Poor team coordination',
      ],
      includes: [
        'Shared Property Vault',
        'Lead Assignment',
        'Ownership Tracking',
        'Follow-Up Reminders',
        'Viewing Tracking',
        'Team Visibility',
        'Weekly Reports',
      ],
      bestFor: 'Agencies with 2–20 agents.',
      price: '₦900,000 setup',
      recurring: '₦180,000/month',
      cta: 'Book Growth Call',
      featured: true,
    },
    {
      name: 'ENTERPRISE',
      descriptor: 'Real Estate Operations Command Center',
      tagline: 'For larger organizations that need visibility and standardization.',
      primaryProblem: 'Operational Visibility & Standardization',
      solves: [
        'Multi-branch coordination',
        'Inconsistent processes',
        'Lead leakage',
        'Management blind spots',
      ],
      includes: [
        'Multi-Branch Management',
        'Centralized Operations',
        'Executive Reporting',
        'Lead Leakage Monitoring',
        'Standardized Workflows',
        'Dashboards',
        'Org-Wide Visibility',
      ],
      bestFor: 'Large agencies, brokerages, and real estate groups.',
      price: 'Custom pricing',
      recurring: null,
      cta: 'Request Enterprise Proposal',
      featured: false,
    },
  ],
} as const

export const LAUNCH_OFFER = {
  title: 'Free Workflow Audit',
  body: "We'll review your current workflow and identify opportunities to improve:",
  items: ['automation', 'lead management', 'operational clarity'],
  closing:
    "You'll leave with a better understanding of what is slowing your business down and what can be improved first.",
  cta: 'Request an Audit',
} as const

export const FOUNDER_NOTE = {
  heading: 'Why OriMind AI Exists',
  body: 'I started OriMind AI after seeing the same problem across businesses: too much manual work, too many disconnected processes, and not enough systems.',
  mission: 'Our mission is simple: Help businesses operate with more clarity, structure, and intelligence.',
  signature: '— Elijah Adeleye, Founder, OriMind AI',
} as const

export const FAQ_ITEMS = [
  {
    question: 'What does OriMind AI do?',
    answer:
      'OriMind AI designs intelligent systems, automation, and workflows that help businesses operate more efficiently.',
  },
  {
    question: 'Who is this for?',
    answer:
      "It's for real estate professionals, agencies, service businesses, and growing teams that need better structure and less operational chaos.",
  },
  {
    question: 'Do you only work with real estate businesses?',
    answer:
      'Real estate is a key focus, but we also support other businesses that need workflow, automation, and operations support.',
  },
  {
    question: 'What happens during the workflow audit?',
    answer: 'We review your current process, identify bottlenecks, and show you where improvement is possible.',
  },
  {
    question: 'Is the audit free?',
    answer: 'Yes. The launch audit is free and designed to help you understand your workflow more clearly.',
  },
  {
    question: 'Do I need technical knowledge to work with you?',
    answer: "No. We handle the technical side and explain everything in simple terms.",
  },
  {
    question: 'How long does implementation take?',
    answer:
    "It depends on the size of the system and the package, but we'll agree on a clear timeline before work begins.",
  },
  {
    question: 'Can you support the system after launch?',
    answer: 'Yes. Ongoing support is available through monthly retainers.',
  },
] as const

export const FINAL_CTA = {
  headline: 'Less chaos. More control.',
  subheadline: "Let's build a better system for your business.",
  primaryCta: 'Book a Workflow Audit',
  secondaryCta: 'WhatsApp Us',
} as const

export const FOOTER = {
  tagline: 'Designing intelligent systems.',
  copyright: `© ${new Date().getFullYear()} OriMind AI`,
} as const
