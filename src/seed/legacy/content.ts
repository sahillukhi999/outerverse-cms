/**
 * Copy that lived in the code of the original OuterVerse website (its `site_settings` table was empty, so these
 * were the live values). It is only used as seed input: after the import, every value here is edited in the CMS.
 */

export const SITE = {
  title: 'OuterVerse — Innovate with technology',
  description: 'Empowering businesses with cutting-edge technology solutions: AI, software, web and mobile engineering.',
  hero: {
    badge: 'Innovate with OuterVerse',
    lines: ['Build Faster.', 'Scale Smarter.', 'Grow with OuterVerse'],
    sub: 'Empowering businesses with cutting-edge technology solutions.',
  },
  heroStats: [
    { value: 31, suffix: '+', label: 'Projects delivered' },
    { value: 5, suffix: '+', label: 'Countries served' },
    { value: 10, suffix: '+', label: 'Industries served' },
    { value: 12, label: 'Service areas' },
  ],
  sliding: 'Next-Generation Digital Engineering & AI',
  about: {
    heading: 'Building intelligent technology that scales.',
    text: 'OuterVerse was founded with a clear purpose: to bridge the gap between advanced technology and real business needs. What started as a passion for building reliable systems has evolved into a full-scale product engineering firm delivering AI-powered platforms, automation tools, and high-performance web applications across industries.',
    footnote: 'Surat, Gujarat, India • London, UK • Jordan • Dubai, UAE',
  },
  aboutPage: {
    heading: 'Building intelligent technology that scales.',
    text: 'A full-scale product engineering firm delivering AI-powered platforms, automation tools, and high-performance web applications across industries.',
    story:
      'OuterVerse was founded with a clear purpose: to bridge the gap between advanced technology and real business needs. What started as a passion for building reliable systems has evolved into a full-scale product engineering firm delivering AI-powered platforms, automation tools, and high-performance web applications across industries.',
  },
  mission:
    'To empower businesses with intelligent, scalable, and secure digital solutions by combining cutting-edge AI technologies, robust engineering practices, and user-centric design.',
  vision:
    'To become a globally trusted technology partner recognized for innovation, reliability, and measurable business impact, helping organizations build future-ready digital products.',
  closing: "We don't just deliver projects, we build technology foundations for long-term success.",
  cta: {
    title: 'Ready to scale?',
    text: 'Book a free 30-min consultation with our team - no strings attached.',
    button: 'Book Your Free Call',
  },
  contact: {
    text: 'Tell us what you want to build. We reply within one business day.',
    email: 'info@outerversetech.com',
    phone: '+91 89188 00982',
    addresses: ['Surat, Gujarat, India', 'London, UK', 'Jordan', 'Dubai, UAE'],
    calLink: 'sahil-lukhi-ummxwi/chat-with-sahil-outerverse',
    linkedin: 'https://www.linkedin.com/company/outerverse-tech/posts/',
  },
  footer: {
    heading: "Ready to scale? Let's talk.",
    text: 'Book a free 30-minute consultation with our team. No strings attached.',
  },
}

export const STATS = [
  { value: '11', label: 'Disciplines', description: 'From AI & Machine Learning to cloud, mobile, design and beyond' },
  { value: '4+ Yrs', label: 'Experience', description: 'Combined expertise in digital transformation and AI engineering' },
  { value: '24/7', label: 'Availability', description: 'Round-the-clock support and monitoring for your critical systems' },
]

export const PRINCIPLES = [
  'Innovation: We continuously explore emerging technologies and push boundaries to deliver forward-thinking and impactful solutions.',
  'Collaboration: We believe the best products are built through strong partnerships, clear communication, and shared ownership.',
  'Quality: We maintain the highest standards in code quality, system architecture, and user experience across every project.',
  'Transparency: We value honesty, clarity, and openness, keeping our clients informed at every stage of the journey.',
]

export const WHY_US = [
  'End-to-end expertise from idea to deployment',
  'Strong focus on AI & Generative AI solutions',
  'Scalable backend and cloud-native architectures',
  'Performance-driven frontend development',
  'User-centric UI/UX design approach',
  'Agile execution with long-term support',
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Technical Assessment',
    description: 'We analyze your business objectives, user requirements, data readiness, and existing systems. This phase includes feasibility checks for AI/ML, architecture review, and defining success metrics.',
    deliverables: ['Problem definition & scope', 'Data and system assessment', 'Technical feasibility & risk analysis'],
  },
  {
    number: '02',
    title: 'Strategy & Architecture Planning',
    description: 'We design the solution architecture, select the right ML approaches (e.g., NLP, CV, LLMs), and define a clear execution roadmap with milestones and measurable KPIs.',
    deliverables: ['System & data architecture', 'Model/technology selection', 'Project roadmap & milestones'],
  },
  {
    number: '03',
    title: 'Development, Integration & Testing',
    description: 'We execute using agile development, building AI models, backend services, and frontend components in parallel with CI/CD and rigorous model evaluation.',
    deliverables: ['Production-grade code & models', 'API and system integrations', 'Testing, validation & performance reports'],
  },
  {
    number: '04',
    title: 'Deployment, Monitoring & Support',
    description: 'We deploy to secure, scalable cloud environments and set up automated monitoring, logging, and continuous model retraining.',
    deliverables: ['Cloud deployment & CI/CD', 'Monitoring & observability', 'Maintenance, scaling & support'],
  },
]

export const FAQS = [
  { question: 'What industries do you specialize in?', answer: 'We work across diverse industries including FinTech, Healthcare, E-commerce, Logistics, EdTech, and Enterprise SaaS. Our team has deep domain expertise that allows us to understand unique industry challenges and deliver tailored solutions.' },
  { question: 'How long does a typical project take?', answer: 'Project timelines vary based on scope and complexity. A minimum viable product (MVP) typically takes 8-12 weeks, while enterprise solutions may take 4-6 months. We provide detailed timelines during our initial consultation.' },
  { question: 'Do you offer post-launch support?', answer: 'Absolutely! We provide comprehensive post-launch support including maintenance, monitoring, bug fixes, and feature enhancements. Our 24/7 support ensures your systems run smoothly at all times.' },
  { question: 'What technologies do you work with?', answer: "We're technology-agnostic and choose the best stack for each project. Our expertise includes React, Node.js, Python, AWS, Azure, GCP, Kubernetes, TensorFlow, and more. We stay current with emerging technologies." },
  { question: 'How do you ensure project quality?', answer: 'Quality is embedded in our process through code reviews, automated testing, continuous integration, and regular client demos. We follow industry best practices and maintain high standards at every stage.' },
  { question: 'Is there a subscription model or one-off pricing?', answer: "We offer both flexible subscription-based retainers and fixed-price project engagements - so you can scale up or down based on your needs. During our discovery call, we'll recommend the model that suits your goals and budget best." },
  { question: 'How quickly can we get started?', answer: 'Most projects kick off within 3–5 business days. After an initial discovery call, we define scope and begin immediately - no lengthy procurement cycles or drawn-out onboarding.' },
]

export const TEAM = [
  {
    name: 'Sahil Lukhi', role: 'Founder & CEO', credentials: 'AI/ML engineer · M.Tech, IIT Kanpur', photo: 'sahil.jpg', email: 'sahil@outerversetech.com', order: 1,
    highlights: ['AI agents, voice AI, generative AI and deep learning', 'Led production voice AI, ML and finance AI platforms', 'Leads architecture and technical delivery'],
  },
  {
    name: 'Devang Patel', role: 'Co-founder & CMO', credentials: 'Business consultant · AI & tech', photo: 'devang.jpg', email: 'devang@outerversetech.com', order: 2,
    highlights: ['Advises CEOs, founders and directors on AI and tech', 'Growth, marketing and business development', 'Builds B2B staff augmentation partnerships'],
  },
  {
    name: 'Saj Mohidin', role: 'Head of AI Transformations', credentials: 'AI solutions architect · Governance & controls', photo: 'saj.jpg', email: 'saj@outerversetech.com', order: 3,
    highlights: ['Implements secure AI with safe adoption', 'Delivers strategic business transformations', 'Risk identification, quantification and remediation'],
  },
  {
    name: 'Majd Barakat', role: 'Regional Partner & Chief Business Officer, MENA', credentials: 'Business partnerships · Jordan & Dubai', photo: 'majd.png', email: '', order: 4,
    highlights: [] as string[],
  },
]

/** Services shown on the homepage ring: name, fallback icon, card colour and up to 4 tech logos (Simple Icons slug + label). */
export const RING_SERVICES: { name: string; icon: string; color: string; techs: [string, string][]; summary: string; points: string[] }[] = [
  { name: 'AI & Generative AI', icon: 'ai', color: 'o', techs: [['googlegemini', 'Gemini'], ['huggingface', 'Hugging Face'], ['langchain', 'LangChain'], ['python', 'Python']], summary: 'Chatbots, copilots and content engines built on the latest language and image models.', points: ['LLM apps & RAG', 'Custom copilots', 'Image & content generation'] },
  { name: 'Machine Learning', icon: 'ml', color: 'sky', techs: [['python', 'Python'], ['scikitlearn', 'scikit-learn'], ['tensorflow', 'TensorFlow'], ['pytorch', 'PyTorch']], summary: 'Prediction models trained on your data and served through reliable APIs.', points: ['Forecasting & scoring', 'Recommendation engines', 'MLOps & monitoring'] },
  { name: 'Deep Learning & Computer Vision', icon: 'vision', color: 'k', techs: [['opencv', 'OpenCV'], ['pytorch', 'PyTorch'], ['nvidia', 'NVIDIA'], ['tensorflow', 'TensorFlow']], summary: 'Neural networks that see: detect, classify and inspect from images and video.', points: ['Defect & safety detection', 'OCR & document AI', 'Edge deployment'] },
  { name: 'AI Agents', icon: 'agents', color: 'butter', techs: [['langchain', 'LangChain'], ['googlegemini', 'Gemini'], ['python', 'Python'], ['fastapi', 'FastAPI']], summary: 'Agents that plan, use your tools and finish multi-step work on their own.', points: ['Voice & chat agents', 'Tool & API calling', 'Human hand-off'] },
  { name: 'Agentic OS', icon: 'agenticOs', color: 'lilac', techs: [['docker', 'Docker'], ['redis', 'Redis'], ['postgresql', 'PostgreSQL'], ['python', 'Python']], summary: 'One layer that runs, connects and governs all your agents and automations.', points: ['Agent orchestration', 'Memory & knowledge', 'Permissions & audit logs'] },
  { name: 'CRM Systems', icon: 'crm', color: 'mint', techs: [['zapier', 'Zapier'], ['hubspot', 'HubSpot'], ['zoho', 'Zoho'], ['postgresql', 'PostgreSQL']], summary: 'Custom CRMs and integrations that fit how your sales team really works.', points: ['Pipelines & automation', 'Lead capture & scoring', 'Reports & dashboards'] },
  { name: 'ERP Systems', icon: 'erp', color: 'peach', techs: [['sap', 'SAP'], ['odoo', 'Odoo'], ['postgresql', 'PostgreSQL'], ['python', 'Python']], summary: 'Operations in one system: inventory, production, billing and reporting.', points: ['Inventory & production', 'Finance & invoicing', 'Role-based access'] },
  { name: 'Websites & Frontend', icon: 'web', color: 'k', techs: [['react', 'React'], ['nextdotjs', 'Next.js'], ['tailwindcss', 'Tailwind CSS'], ['typescript', 'TypeScript']], summary: 'Fast, responsive sites and web apps your customers enjoy using.', points: ['Next.js & React', 'SEO & performance', 'Headless CMS'] },
  { name: 'Backend & APIs', icon: 'backend', color: 'rose', techs: [['nodedotjs', 'Node.js'], ['fastapi', 'FastAPI'], ['postgresql', 'PostgreSQL'], ['graphql', 'GraphQL']], summary: 'Secure, scalable services and APIs that power your products.', points: ['REST & GraphQL', 'Databases & queues', 'Auth & integrations'] },
  { name: 'DevOps & Cloud', icon: 'devops', color: 'c', techs: [['docker', 'Docker'], ['kubernetes', 'Kubernetes'], ['terraform', 'Terraform'], ['githubactions', 'GitHub Actions']], summary: 'Automated delivery and cloud infrastructure that stays up and stays lean.', points: ['CI/CD pipelines', 'Docker & Kubernetes', 'Monitoring & cost control'] },
  { name: 'Mobile Apps', icon: 'mobile', color: 'o', techs: [['flutter', 'Flutter'], ['swift', 'Swift'], ['kotlin', 'Kotlin'], ['firebase', 'Firebase']], summary: 'iOS and Android apps with smooth design and AI features built in.', points: ['Flutter & native', 'Offline & push', 'Store launch & updates'] },
  { name: 'UI/UX & Graphic Design', icon: 'design', color: 'butter', techs: [['figma', 'Figma'], ['framer', 'Framer'], ['sketch', 'Sketch'], ['blender', 'Blender']], summary: 'Interfaces and brand visuals that look sharp and are easy to use.', points: ['Research & wireframes', 'Design systems', 'Brand & marketing graphics'] },
]
