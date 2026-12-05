/**
 * Copy for the About page, from the OuterVerse About-page content document.
 * Seed input only: after the import everything here is edited in the CMS (Pages → About).
 * Rules followed: no testimonials/logos/certifications until real ones exist, no headcount, clients described not named.
 */

export const ABOUT = {
  meta: {
    title: 'About OuterVerse | AI & Software Engineering | India, UK and MENA',
    description: 'OuterVerse builds production AI, software and automation, from AI calling agents and CRMs to computer vision. Locations: Surat (India), London (UK), Jordan and Dubai (UAE).',
  },
  hero: {
    pill: 'About OuterVerse',
    heading: 'We build AI and software that runs in *production*, not in a pilot.',
    text: 'OuterVerse is a product engineering company. Since 2023 we have built AI and agentic systems, CRMs and ERPs, websites, mobile apps and the cloud platforms behind them, for clients in 5+ countries.',
    primary: { label: 'See our work', url: '/projects' },
    secondary: { label: 'Book a free 30-minute call', url: '/contact' },
    badges: ['Surat, India', 'London, UK', 'Jordan', 'Dubai, UAE', 'Since 2023'],
  },
  story: {
    pill: 'Our story',
    heading: 'Building intelligent technology that scales',
    paragraphs: [
      'OuterVerse was founded in 2023 with a clear purpose: to close the gap between advanced technology and real business needs. Sahil Lukhi, an AI/ML engineer from IIT Kanpur, and Devang Patel, a business consultant who advises CEOs and founders, started it out of a shared passion for building reliable systems.',
      'Today we work across 12 areas, from AI and agents to business software, web and mobile apps, and the cloud they run on. We take every project from first workshop to production, and keep it running after launch.',
    ],
    tagsLabel: 'The 12 areas we work in',
  },
  numbers: {
    pill: 'By the numbers',
    heading: 'Built since 2023, shipped across the world.',
    items: [
      { value: '31+', label: 'Projects delivered' },
      { value: '5+', label: 'Countries served' },
      { value: '10+', label: 'Industries served' },
      { value: '4', label: 'Locations: Surat, London, Jordan and Dubai' },
    ],
    footLabel: 'Industries we have served',
    footTags: ['SaaS', 'E-commerce', 'Retail', 'Fashion', 'Jewelry', 'Finance', 'B2B sales & marketing', 'Construction', 'Mechanical engineering', 'Industrial inspection'],
  },
  services: {
    pill: 'What we do',
    heading: 'What we build',
    text: 'Six service lines covering 12 areas, from AI to design. We take each project from first workshop to production, then keep it running.',
    items: [
      { title: 'AI & agentic AI', tone: 'o', text: 'AI agents, voice agents, RAG assistants, predictive models, vision systems and custom fine-tuned LLMs.',
        tags: ['AI & Generative AI', 'Machine Learning', 'Deep Learning & Computer Vision', 'AI Agents', 'Agentic OS'],
        proof: [['AI Voice Agent Platform', '/projects/ai-voice-agent-platform'], ['Agentic Operations Platform', '/projects/agentic-operations-platform'], ['E-commerce Customer Intelligence', '/projects/ecommerce-customer-intelligence'], ['Radiographic Weld Inspection', '/projects/radiographic-weld-inspection']] },
      { title: 'Business software', tone: 'peach', text: 'Custom CRMs and ERPs, cloud platforms, and APIs that connect the tools you already use.',
        tags: ['CRM Systems', 'ERP Systems', 'Backend & APIs'],
        proof: [['Construction Operations & CRM', '/projects/construction-operations-crm']] },
      { title: 'Web & mobile apps', tone: 'lilac', text: 'Websites, web apps and portals, cross-platform mobile apps in React Native and Flutter, and the design behind them.',
        tags: ['Websites & Frontend', 'Mobile Apps', 'UI/UX & Graphic Design'],
        proof: [['Portfolio', '/projects']] },
      { title: 'Cloud & DevOps', tone: 'k', text: 'DevOps consulting and managed DevOps on AWS, Google Cloud and Azure.',
        tags: ['DevOps & Cloud'],
        proof: [['AI Voice Agent Platform (Docker, monitoring, alerting)', '/projects/ai-voice-agent-platform']] },
      { title: 'QA & assurance', tone: 'mint', text: 'Manual and automated testing, load and security checks, and AI output review.',
        tags: ['Across all areas'],
        proof: [['Every project we ship', '/projects']] },
      { title: 'Consulting & automation', tone: 'butter', text: 'Industry-specific process audits, on site when needed, then automation.',
        tags: ['Across all areas'],
        proof: [['Radiographic Weld Inspection', '/projects/radiographic-weld-inspection']] },
    ],
  },
  process: {
    pill: 'How we work',
    heading: 'From first call to production',
    text: 'Four steps, and at each one you get something you can check.',
    label: 'You get',
    steps: [
      { number: '01', title: 'Discover', description: 'We run workshops, or visit your site, to see how the work really happens.', deliverables: ['A workflow map', 'A check that your data can support the solution', 'A fixed scope with an estimate'] },
      { number: '02', title: 'Design', description: 'We plan the architecture, data model and integrations, and prototype the screens.', deliverables: ['An architecture plan', 'A clickable prototype', 'A milestone plan'] },
      { number: '03', title: 'Build and test', description: 'We work in short sprints, with QA built in from the start.', deliverables: ['A working demo every sprint', 'Test reports', 'The code in your own repository'] },
      { number: '04', title: 'Launch and support', description: 'We set up CI/CD, monitoring and alerts, then hand over.', deliverables: ['A production system', 'Handover documents', 'Ongoing support or a dedicated team'] },
    ],
  },
  principles: {
    pill: 'Principles',
    heading: 'How we think about the work',
    text: 'Each principle is backed by a real project, so it is not boilerplate.',
    items: [
      { title: 'We see the work before we automate it', text: 'We visit your site and work alongside your team before we design anything.', proof: 'Weld inspection: on-site discovery with the client\'s team' },
      { title: 'Production or it doesn\'t count', text: 'Monitoring, logs and alerts are part of every build, not an extra.', proof: 'Voice platform alerting; every CRM sync logged' },
      { title: 'Our AI says when it isn\'t sure', text: 'Our systems flag low confidence instead of guessing.', proof: 'Weld inspection reads that decline when unsure; call summaries that flag missing details' },
      { title: 'Your data and code stay yours', text: 'NDA as standard, full IP transfer, and code in your own repository. Data is encrypted and access is role-based, in line with GDPR and India\'s DPDP Act.', proof: 'Weld inspection runs fully offline on the client\'s PCs' },
      { title: 'No lock-in', text: 'We design so you can switch AI models, carriers or vendors later.', proof: 'Voice platform: four telephony carriers and three AI models behind one interface' },
    ],
  },
  team: { pill: 'Leadership', heading: "The people you'll work with", text: 'A small senior team. The founders stay on your project from the first call to launch.' },
  roles: {
    pill: 'The working team',
    heading: 'The skills behind every project',
    chips: ['AI/ML engineering', 'Frontend development', 'Mobile development (React Native and Flutter)', 'UI/UX design', 'DevOps', 'Quality assurance', 'Business development'],
    footText: 'Need a bigger team? We add engineers from our extended network, so you can scale without hiring.',
  },
  work: { pill: 'Proof', heading: "Work we've shipped", slugs: ['ai-voice-agent-platform', 'radiographic-weld-inspection', 'ecommerce-customer-intelligence'] },
  commitments: {
    pill: 'Trust',
    heading: 'Your data and code stay yours',
    text: 'The commitments we stand behind on every engagement.',
    items: [
      'NDA as standard on every engagement',
      'Full IP transfer, with code kept in your own repository',
      'Sensitive data stored and sent encrypted',
      'Role-based access, so people see only what their role allows',
      'AI calls disclosed to callers, and recorded only with consent',
      "Practices aligned with GDPR and India's DPDP Act",
    ],
  },
  contact: {
    pill: 'Contact',
    heading: "Got an idea? We'll engineer it.",
    text: "Tell us the workflow, product or team gap. We'll map it, scope it honestly and put the right engineers on it.",
    offices: [
      { text: 'Surat, Gujarat, India', note: 'Indian hours' },
      { text: 'London, UK', note: 'UK and European hours' },
      { text: 'Jordan', note: 'MENA region' },
      { text: 'Dubai, UAE', note: 'MENA region' },
    ],
    phoneNote: 'Devang Patel',
  },
}

/** Leadership: titles, focus lines, bios and LinkedIn links from the About-page document. */
export const LEADERS = [
  { name: 'Sahil Lukhi', role: 'Founder · CEO', focus: 'Turns AI ideas into systems that run in production.',
    bio: 'Sahil is an AI/ML engineer with an M.Tech from IIT Kanpur, and leads architecture and technical delivery at OuterVerse. He has led production voice AI, machine learning and finance AI platforms, and works across AI agents, generative AI and deep learning.',
    linkedin: 'https://www.linkedin.com/in/sahillukhi' },
  { name: 'Devang Patel', role: 'Co-founder · CMO', focus: 'Connects business goals to the right technology.',
    bio: "Devang is a business consultant who advises CEOs, founders and directors on AI and technology. He leads growth, marketing and business development, and builds OuterVerse's B2B staff augmentation partnerships.",
    linkedin: 'https://www.linkedin.com/in/devang-patel-848351216' },
  { name: 'Saj Mohidin', role: 'Head of AI Transformations', focus: 'Makes AI adoption secure, governed and measurable.',
    bio: 'Saj is an AI solutions architect specializing in governance and controls, based in London. He implements secure AI solutions, leads strategic business transformations, and identifies, quantifies and remediates risk.',
    linkedin: '' },
  { name: 'Majd Barakat', role: 'Regional Partner & Chief Business Officer, MENA', focus: 'Brings OuterVerse to businesses in Jordan and Dubai.',
    bio: "Majd is OuterVerse's Regional Partner and Chief Business Officer for MENA. He works with businesses in Jordan and Dubai, and is the first point of contact for companies in the region.",
    linkedin: '' },
]

export const LOCATIONS = {
  pill: 'Where we are',
  heading: 'Four places, one team.',
  text: 'From Surat to London, Jordan and Dubai, so there is always someone in your time zone.',
  items: [
    { city: 'Surat', region: 'Gujarat', country: 'India', flag: 'in', landmark: 'bourse', landmarkName: 'Surat Diamond Bourse', note: 'Indian hours' },
    { city: 'London', region: '', country: 'United Kingdom', flag: 'gb', landmark: 'eye', landmarkName: 'The London Eye', note: 'UK and European hours' },
    { city: 'Jordan', region: '', country: 'Middle East', flag: 'jo', landmark: 'petra', landmarkName: 'Petra, the Treasury', note: 'MENA region' },
    { city: 'Dubai', region: '', country: 'United Arab Emirates', flag: 'ae', landmark: 'burj', landmarkName: 'Burj Khalifa', note: 'MENA region' },
  ],
}
