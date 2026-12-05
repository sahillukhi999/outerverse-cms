/**
 * Content from the "Site Restructure" plan (22 Nov 2026): one service structure (6 lines / 12 areas),
 * a real Services page, a short Home, a rewritten FAQ and the legal drafts.
 * Seed input only; after the import everything is edited in the CMS.
 */

export const HOME = {
  title: 'OuterVerse | AI, software and automation that run your business',
  description: 'OuterVerse is an AI and software engineering company in Surat, London, Jordan and Dubai. AI agents, machine learning, CRMs and ERPs, web and mobile apps, and the cloud they run on.',
  hero: {
    pill: 'AI & software engineering · Surat, London, Jordan, Dubai',
    heading: 'We build the AI, software and automation that run your business.',
    sub: 'AI agents and voice agents, machine learning and computer vision, CRMs and ERPs, web and mobile apps, and the cloud they run on. One team, from first workshop to production.',
  },
  ring: { heading: 'What we build', text: '12 areas, one team. Spin the ring and pick an area to see what we build.' },
  work: {
    pill: 'Selected work',
    heading: 'Selected work',
    slugs: ['ai-voice-agent-platform', 'radiographic-weld-inspection', 'jewelry-erp-and-production-dashboard'],
  },
  about: {
    pill: 'About OuterVerse',
    heading: 'A senior team across four locations',
    text: 'Founded in 2023, OuterVerse closes the gap between advanced technology and real business needs. Our founders stay on your project from the first call to launch.',
    link: { label: 'Read our story', url: '/about' },
  },
}

/** The 12 ring cards: area, card colour, one line, three "what we build" points, and up to four tool logos (Simple Icons slug, label). */
export const RING = [
  { name: 'AI & Generative AI', icon: 'ai', color: 'o', summary: 'Chatbots, copilots and content engines built on the latest language and image models.', points: ['LLM apps and RAG', 'Custom copilots', 'Image and content generation'], techs: [['anthropic', 'Claude'], ['googlegemini', 'Gemini'], ['langchain', 'LangChain'], ['huggingface', 'Hugging Face']] },
  { name: 'Machine Learning', icon: 'ml', color: 'sky', summary: 'Prediction models trained on your data and served through reliable APIs.', points: ['Forecasting and scoring', 'Customer segmentation', 'MLOps and monitoring'], techs: [['scikitlearn', 'scikit-learn'], ['xgboost', 'XGBoost'], ['lightgbm', 'LightGBM'], ['mlflow', 'MLflow']] },
  { name: 'Deep Learning & Computer Vision', icon: 'vision', color: 'k', summary: 'Neural networks that see: they detect, classify and inspect from images and video.', points: ['Defect and safety detection', 'OCR and document AI', 'Offline and edge deployment'], techs: [['pytorch', 'PyTorch'], ['tensorflow', 'TensorFlow'], ['opencv', 'OpenCV']] },
  { name: 'AI Agents', icon: 'agents', color: 'butter', summary: 'Agents that plan, use your tools and finish multi-step work on their own.', points: ['Voice and chat agents', 'Tool and API calling', 'Human hand-off'], techs: [['langchain', 'LangChain'], ['modelcontextprotocol', 'MCP'], ['fastapi', 'FastAPI']] },
  { name: 'Agentic OS', icon: 'agenticOs', color: 'lilac', summary: 'One layer that runs, connects and governs all your agents and automations.', points: ['Agent orchestration', 'Memory and knowledge', 'Permissions, budgets and audit logs'], techs: [['modelcontextprotocol', 'MCP'], ['postgresql', 'PostgreSQL'], ['redis', 'Redis'], ['docker', 'Docker']] },
  { name: 'CRM Systems', icon: 'crm', color: 'mint', summary: 'Custom CRMs and integrations that fit how your sales team really works.', points: ['Pipelines and automation', 'Lead capture and scoring', 'Reports and dashboards'], techs: [['nextdotjs', 'Next.js'], ['postgresql', 'PostgreSQL'], ['hubspot', 'HubSpot']] },
  { name: 'ERP Systems', icon: 'erp', color: 'peach', summary: 'Operations in one system: inventory, production, billing and reporting.', points: ['Inventory and production tracking', 'Billing and invoicing', 'Role-based access'], techs: [['react', 'React'], ['nodedotjs', 'Node.js'], ['postgresql', 'PostgreSQL']] },
  { name: 'Websites & Frontend', icon: 'web', color: 'k', summary: 'Fast, responsive websites and web apps your customers enjoy using.', points: ['Next.js and React apps', 'SEO and performance', 'Headless CMS'], techs: [['react', 'React'], ['nextdotjs', 'Next.js'], ['typescript', 'TypeScript'], ['tailwindcss', 'Tailwind CSS']] },
  { name: 'Backend & APIs', icon: 'backend', color: 'rose', summary: 'Secure, scalable services and APIs that power your products.', points: ['REST APIs and webhooks', 'Databases and queues', 'Authentication and integrations'], techs: [['python', 'Python'], ['fastapi', 'FastAPI'], ['nodedotjs', 'Node.js'], ['postgresql', 'PostgreSQL']] },
  { name: 'DevOps & Cloud', icon: 'devops', color: 'c', summary: 'Automated delivery and cloud infrastructure that stays up and stays lean.', points: ['CI/CD pipelines', 'Docker and Kubernetes', 'Monitoring, alerting and cost control'], techs: [['googlecloud', 'Google Cloud'], ['docker', 'Docker'], ['kubernetes', 'Kubernetes'], ['githubactions', 'GitHub Actions']] },
  { name: 'Mobile Apps', icon: 'mobile', color: 'o', summary: 'Cross-platform apps in React Native and Flutter, with AI features built in.', points: ['React Native and Flutter apps', 'Offline sync and push notifications', 'Store launch and updates'], techs: [['react', 'React Native'], ['flutter', 'Flutter'], ['firebase', 'Firebase']] },
  { name: 'UI/UX & Graphic Design', icon: 'design', color: 'butter', summary: 'Interfaces and brand visuals that look sharp and are easy to use.', points: ['Research and wireframes', 'Design systems and prototypes', 'Brand and marketing graphics'], techs: [['figma', 'Figma']] },
] as const

const P = (label: string, slug: string) => [label, `/projects/${slug}`] as [string, string]

export const SERVICES_PAGE = {
  title: 'Services',
  meta: { title: 'Services | AI, software, web, mobile and cloud engineering | OuterVerse', description: 'Six service lines covering 12 areas: AI and agentic AI, business software, web and mobile apps, and cloud and DevOps, with QA and consulting in every project.' },
  header: { pill: 'Services', heading: 'Everything you need to ship, in one team.', text: 'Six service lines covering 12 areas. Each area links to work where we have done it.' },
  hero: {
    pill: 'ENGINEERING THE NEXT',
    heading: "We build\nwhat's next.",
    text: 'From intelligent systems to digital products, we engineer solutions that help businesses evolve, operate smarter, and scale.',
    primary: { label: 'Explore our capabilities', url: '#capabilities' },
    secondary: { label: 'Start a project', url: '/contact' },
    nodes: ['AI & agents', 'Data', 'Software', 'Web & mobile', 'Cloud & DevOps', 'Automation'],
  },
  finder: {
    pill: 'Find your fit',
    heading: 'What are you trying to solve?',
    text: "You don't need to know the technology. Start with the problem.",
    options: [
      { goal: 'Automate operations', summary: 'Take repeat work off your team: connect your tools, let agents handle the routine steps, and keep a human in the loop where it matters.', capabilities: ['Workflow automation', 'Integrations', 'AI agents', 'Process orchestration'], project: { label: 'Agentic Operations Platform', url: '/projects/agentic-operations-platform' } },
      { goal: 'Build with AI', summary: 'Put AI inside your product or your business: assistants on your own data, models that predict, and workflows that think.', capabilities: ['AI applications', 'RAG', 'Predictive models', 'Intelligent workflows'], project: { label: 'KnowledgeFlow AI', url: '/projects/knowledgeflow-ai' } },
      { goal: 'Launch a product', summary: 'From first sketch to live product: the architecture, the design, the apps and the infrastructure, with one team.', capabilities: ['Product architecture', 'UI/UX', 'Web and mobile', 'Backend', 'Deployment'], project: { label: 'Pabau GO', url: '/projects/pabau-go' } },
      { goal: 'Use data better', summary: 'Turn the data you already have into decisions: clean pipelines, dashboards people open, and models that look ahead.', capabilities: ['Analytics', 'Data pipelines', 'Segmentation', 'Predictive insights'], project: { label: 'E-commerce Customer Intelligence', url: '/projects/ecommerce-customer-intelligence' } },
    ],
  },
  groups: [
    { title: 'AI & agentic AI', tone: 'peach', areas: [
      { name: 'AI & Generative AI', tools: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'Hugging Face'], build: ['LLM apps and RAG', 'Custom copilots', 'Image and content generation', 'Custom fine-tuned LLMs'], proof: [P('KnowledgeFlow AI', 'knowledgeflow-ai'), P('JewelPro AI Platform', 'jewelpro-ai-platform'), P('Financial Analytics Platform', 'financial-analytics-platform-ai')] },
      { name: 'Machine Learning', tools: ['scikit-learn', 'XGBoost', 'LightGBM', 'MLflow'], build: ['Forecasting and scoring', 'Customer segmentation', 'MLOps and monitoring'], proof: [P('E-commerce Customer Intelligence', 'ecommerce-customer-intelligence')] },
      { name: 'Deep Learning & Computer Vision', tools: ['PyTorch', 'TensorFlow', 'OpenCV', 'YOLO'], build: ['Defect and safety detection', 'OCR and document AI', 'Offline and edge deployment'], proof: [P('Radiographic Weld Inspection', 'radiographic-weld-inspection'), P('Wall Defect Classification', 'wall-defect-classification-cnn'), P('Fall Detection', 'fall-detection'), P('VisionGuard AI', 'visionguard-ai'), P('Real-time Emotion & Proximity Monitor', 'real-time-emotion-and-proximity-monitor')] },
      { name: 'AI Agents', tools: ['LangChain', 'CrewAI', 'MCP', 'FastAPI'], build: ['Voice and chat agents', 'Tool and API calling', 'Human hand-off'], proof: [P('AI Voice Agent Platform', 'ai-voice-agent-platform')] },
      { name: 'Agentic OS', tools: ['MCP', 'PostgreSQL', 'Redis', 'Docker'], build: ['Agent orchestration', 'Memory and knowledge', 'Permissions, budgets and audit logs'], proof: [P('Agentic Operations Platform', 'agentic-operations-platform')] },
    ] },
    { title: 'Business software', tone: 'c', areas: [
      { name: 'CRM Systems', tools: ['Next.js', 'PostgreSQL', 'HubSpot', 'Microsoft 365'], build: ['Pipelines and automation', 'Lead capture and scoring', 'Reports and dashboards'], proof: [P('Construction Operations & CRM', 'construction-operations-crm'), P('Call Analytics Dashboard', 'call-analytics-dashboard')] },
      { name: 'ERP Systems', tools: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'], build: ['Inventory and production tracking', 'Billing and invoicing', 'Role-based access'], proof: [P('Jewelry ERP & Production Dashboard', 'jewelry-erp-and-production-dashboard'), P('POS & Inventory System', 'pos-and-inventory-system')] },
      { name: 'Backend & APIs', tools: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL'], build: ['REST APIs and webhooks', 'Databases and queues', 'Authentication and integrations'], proof: [P('School Admin Panel', 'school-admin-panel')] },
    ] },
    { title: 'Web & mobile apps', tone: 'lilac', areas: [
      { name: 'Websites & Frontend', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'], build: ['Next.js and React apps', 'SEO and performance', 'Headless CMS'], proof: [P('Packaging manufacturer website', 'cartonlux-packaging-manufacturing-website'), P('Early-education website', 'kinderroots-early-childhood-education-platform'), P('Cromitopia', 'cromitopia-kawaii-aesthetic-ecommerce-platform'), P('Headless CMS Website', 'headless-cms-website'), P('E-commerce Storefront', 'e-commerce-storefront')] },
      { name: 'Mobile Apps', tools: ['React Native', 'Flutter', 'Firebase'], build: ['React Native and Flutter apps', 'Offline sync and push notifications', 'Store launch and updates'], proof: [P('Urban VPN', 'urban-vpn'), P('Pabau GO', 'pabau-go'), P('DressLily', 'dresslily-online-fashion')] },
      { name: 'UI/UX & Graphic Design', tools: ['Figma'], build: ['Research and wireframes', 'Design systems and prototypes', 'Brand and marketing graphics'], proof: [P('AI Photo Enhancer', 'ai-photo-enhancer'), P('Evento', 'evento'), P('Resolve App', 'resolve-app'), P('StitchHub', 'stitchhub'), P('VeganVibe', 'veganvibe'), P('WashOn', 'washon')] },
    ] },
    { title: 'Cloud & DevOps', tone: 'sky', areas: [
      { name: 'DevOps & Cloud', tools: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions'], build: ['CI/CD pipelines', 'Docker and Kubernetes', 'Monitoring, alerting and cost control'], proof: [P('AI Voice Agent Platform', 'ai-voice-agent-platform')] },
    ] },
  ],
  everyHeading: 'Part of every project',
  every: [
    { title: 'QA & assurance', text: 'Manual and automated testing, load and security checks, and AI output review, from the first sprint.' },
    { title: 'Consulting & automation', text: 'Industry-specific process audits, on site when needed, then automation.', link: { label: 'See Radiographic Weld Inspection', url: '/projects/radiographic-weld-inspection' } },
  ],
  ways: {
    pill: 'Ways to work with us',
    heading: 'Pick the model that fits.',
    items: [
      { model: 'Tech partner', text: 'Your long-term tech team: roadmap, build and run.', best: 'Companies without an in-house tech team' },
      { model: 'Fixed-scope project', text: 'We own delivery from discovery to launch.', best: 'A defined product or platform' },
      { model: 'Dedicated team', text: 'Engineers on your stack and sprints, billed monthly.', best: 'Ongoing roadmaps' },
      { model: 'White-label partner', text: "We build under your agency's brand.", best: 'Agencies and consultancies' },
      { model: 'Support & maintenance', text: 'Monitoring, fixes and updates after launch.', best: 'Live products' },
    ],
  },
  cta: { heading: "Have something ambitious in mind?\nLet's engineer it.", text: "From a new product idea to a complex business system, let's discuss what you want to build.", button: { label: 'Start a project', url: '/contact' } },
}

export const FAQ_ITEMS = [
  { question: 'What industries do you work in?', answer: "SaaS, e-commerce and retail, fashion and jewelry, finance, B2B sales and marketing, construction, mechanical engineering and industrial inspection. If yours isn't listed, we start by learning your domain, on site when needed." },
  { question: 'How long does a project take?', answer: 'It depends on scope. After the discovery call we send a fixed scope with milestones and an estimate, so you know the timeline before you commit.' },
  { question: 'How do you charge?', answer: 'Fixed price for a defined project. Monthly for dedicated teams and ongoing support. We recommend a model after the discovery call.' },
  { question: 'How quickly can we start?', answer: "As soon as the paperwork is signed. There's no long onboarding." },
  { question: 'Who owns the code and the IP?', answer: 'You do. We work under NDA as standard, transfer the full IP, and keep the code in your own repository.' },
  { question: 'Do you support the product after launch?', answer: 'Yes: monitoring, fixes and updates, or a dedicated team. With people in Surat, London, Jordan and Dubai, we cover Indian, UK, European and Middle East hours.' },
  { question: 'How do you make sure the quality is right?', answer: 'QA from the first sprint, code reviews, automated tests and CI, and a working demo at the end of every sprint.' },
  { question: 'What technologies do you use?', answer: 'Whatever fits your project and your existing stack. The Services page lists the tools we use in each area.' },
  { question: 'Can you work white-label for our agency?', answer: 'Yes. We build under your brand and under NDA, and we can join your client calls as part of your team.' },
  { question: 'How soon will you reply?', answer: 'Within one business day, by email or on the booked call.' },
]

export const CONTACT_PAGE = {
  meta: { title: 'Contact | Book a free call | OuterVerse', description: 'Book a free 30-minute call with OuterVerse, or email the team. Locations: Surat, London, Jordan and Dubai. We reply within one business day.' },
  header: { pill: 'Contact', heading: "Let's talk about what you want to build.", text: 'Book a free 30-minute consultation with our team, no strings attached. We reply within one business day.' },
  intro: 'Tell us what you want to build. We reply within one business day.',
}

export const WORK_PAGE = {
  meta: { title: 'Work | AI, CRM, ERP, web and mobile projects | OuterVerse', description: 'Case studies and projects from OuterVerse: AI agents, computer vision, machine learning, CRMs, ERPs, websites, mobile apps and design.' },
  header: { pill: 'Our work', heading: "Projects we've shipped.", text: 'AI, CRMs, ERPs, websites, mobile apps and design, built for clients in 5+ countries.' },
}

/** Legal drafts (for a lawyer to review). Created as DRAFT pages, so nothing goes live until you publish them. */
type Sec = [string, string[], string[]?]
export const PRIVACY: { title: string; updated: string; sections: Sec[] } = {
  title: 'Privacy Policy',
  updated: 'Last updated: [date]',
  sections: [
    ['Who we are', ['OuterVerse ("we", "us") builds AI and software for businesses, based in Surat, Gujarat, India, with a presence in London, Jordan and Dubai. [Once registered: add the legal entity name, registration number and registered address.] For any privacy question, email info@outerversetech.com.']],
    ['What we collect', [], ['When you email us: your name, email address and anything you include in your message.', 'When you book a call: your name, email address, the time you choose and any notes you add. Bookings are handled by Cal.com.', 'When you call us: your phone number and what we discuss.', 'When you browse the site: standard technical data that our hosting provider logs, such as IP address, browser type and pages visited. [Confirm: the site stores a small setting in your browser so the loading animation shows only on your first visit.]', 'Analytics: we do not use analytics today. [When you add it, name the tool, say what it collects, and add a cookie notice.]']],
    ['How we use it', [], ['To reply to your inquiry and arrange calls.', 'To prepare proposals and deliver the work you ask for.', 'To keep business records and meet our legal obligations.']],
    ['', ['We do not sell your personal data, and we do not use it for advertising.']],
    ['Legal basis (UK and EU visitors)', ['We rely on our legitimate interest in responding to business inquiries, on steps you ask us to take before a contract, on our legal obligations, and on your consent where we ask for it.']],
    ['India (Digital Personal Data Protection Act, 2023)', ['We process your data for the purpose you give it to us, such as replying to your message. You can withdraw consent at any time by emailing us.']],
    ['Who we share it with', [], ['Service providers that help us run the business: Cal.com for bookings, [email provider] for email and [hosting provider] for the site. They may only use your data to provide their service to us.', 'Authorities, where the law requires it.']],
    ['International transfers', ['Our team works from India and the UK, and some providers store data in other countries, including the US. [Describe the safeguards, such as standard contractual clauses, once a lawyer confirms them.]']],
    ['How long we keep it', ["Inquiries that don't become projects: [24 months]. Client records: as long as the contract and the law require."]],
    ['How we protect it', ['Access is limited to the people who need it, and sensitive data is stored and sent encrypted.']],
    ['Data in client projects', ["When we handle personal data inside a client's systems, we do so on the client's instructions, under our agreement with that client."]],
    ['Your rights', [], ['UK and EU: you can ask to access, correct, delete or move your data, or to restrict or object to how we use it. You can also complain to the Information Commissioner\'s Office (UK) or your local authority.', 'India: you can ask to access, correct or erase your data, nominate someone to act for you, and raise a grievance with us. If we do not resolve it, you can complain to the Data Protection Board of India.']],
    ['', ['To use any of these rights, email info@outerversetech.com. We reply within one business day and resolve requests within the time the law allows.']],
    ['Children', ['This site is for businesses and is not aimed at anyone under 18.']],
    ['Changes', ["We'll update this page when our practices change, and show the date at the top."]],
  ],
}

export const TERMS: { title: string; updated: string; sections: Sec[] } = {
  title: 'Terms of Use',
  updated: 'Last updated: [date]',
  sections: [
    ['About these terms', ['These terms apply to your use of outerversetech.com, run by OuterVerse [once registered: legal entity name and number]. By using the site, you agree to them.']],
    ['Using the site', ["You may browse the site, share links to it and contact us through it. Please don't misuse it: no attempts to break or overload it, no automated scraping, and nothing unlawful."]],
    ['Our content', ["The text, design, images and code of this site belong to OuterVerse, or are used with permission. Client work is shown with the client's permission, and client details are left out where they asked. Third-party names and logos belong to their owners."]],
    ['Information only', ['The site describes our services and past work. It is not an offer or a quote. Results shown come from specific projects and may differ for yours. Any work we do for you is governed by a separate written agreement.']],
    ['Bookings and messages', ['Call bookings run through Cal.com, under its own terms. We aim to reply within one business day.']],
    ['Links to other sites', ["We link to sites we don't control, such as LinkedIn and Cal.com. We're not responsible for their content or practices."]],
    ['No warranty', ["We keep the site accurate and available, but we can't promise it will always be error-free or online."]],
    ['Limits on liability', ["As far as the law allows, we're not liable for losses arising from your use of the site. Nothing in these terms limits liability that the law does not allow us to limit."]],
    ['Privacy', ['Our Privacy Policy explains how we handle personal data: /privacy']],
    ['Governing law', ['[Proposed: the laws of India, with the courts of Surat, Gujarat. A lawyer should confirm this, and whether UK visitors need different terms.]']],
    ['Changes', ['We may update these terms and will show the date at the top.']],
    ['Contact', ['info@outerversetech.com']],
  ],
}
