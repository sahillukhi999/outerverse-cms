/**
 * Starter wording of the legal pages. Seed input only: the import copies it into Pages → Privacy, Terms,
 * Cookies and Data deletion, and from then on it is edited in the CMS. **Double stars** mark a key phrase, [label](link) makes a link.
 */
export type LegalSlug = 'privacy' | 'terms' | 'cookies' | 'data-deletion'
export type LegalText = { title: string; updated: string; intro: string; sections: { title: string; text: string[] }[] }

export const LEGAL_CONTACT = {
  name: 'Outerverse Tech',
  address: '322, Opera Business Hub, Near Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101',
  phone: '+91 78745 27239', // Sahil. The main number in Site settings is Devang's.
  email: 'info@outerversetech.com',
}

export const LEGAL: Record<LegalSlug, LegalText> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: 28 November 2026',
    intro: 'This page applies to the website outerversetech.com operated by Outerverse Tech ("OuterVerse", "we", "us"), a proprietorship registered at 322, Opera Business Hub, Near Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101, India.',
    sections: [
      {
        title: 'Information we collect',
        text: [
          'We collect **information you give us directly**, such as your name, email address, subject and message when you use our contact form, and details you provide when booking a meeting with us. We also collect basic technical data (browser type, pages visited, approximate location from IP address) through cookies and similar technologies.',
        ],
      },
      {
        title: 'How we use it',
        text: [
          'To respond to enquiries, provide and improve our services, schedule calls, send updates you have asked for, secure our website and meet legal obligations.',
        ],
      },
      {
        title: 'WhatsApp messaging platform and Meta platform data',
        text: [
          'Outerverse Tech provides a WhatsApp messaging platform that lets businesses ("our customers") communicate with their own customers over WhatsApp. When this platform is used, we process WhatsApp phone numbers, profile names, message content, media, delivery and read status, and related metadata. Messages are sent and received through Meta\'s WhatsApp Business Platform, so this data is transmitted to and from Meta and is also subject to Meta\'s own terms and privacy policy.',
          'For this platform data, our customer decides why and how their end-users\' data is used, and we process it on their behalf and only to deliver the service: sending and receiving messages, showing conversations, templates, analytics and support. **We do not sell this data, use it for advertising, or use it to build profiles** for unrelated purposes, and we do not share it except with Meta as needed to deliver messages, with infrastructure providers that process it for us, or where law requires.',
        ],
      },
      {
        title: 'Retention and security of platform data',
        text: [
          'Message content and phone numbers are kept only while our customer\'s account is active and for as long as the customer needs them, then **deleted or anonymised within 90 days** after the account is closed or a valid deletion request is completed, unless law requires us to keep something longer. Data is encrypted in transit, access is limited to authorised personnel and our service providers, and we apply access controls and monitoring. No system is perfectly secure, and we will notify affected customers of a data breach as required by law.',
        ],
      },
      {
        title: 'Sharing',
        text: [
          '**We do not sell personal data.** We share it only with service providers that help us run the website and communicate with you (for example hosting, database and scheduling providers), and where required by law. Providers act on our instructions.',
        ],
      },
      {
        title: 'Data retention and security',
        text: [
          'We keep personal data only as long as needed for the purposes above and apply reasonable technical and organisational safeguards to protect it.',
        ],
      },
      {
        title: 'Your rights',
        text: [
          'You may request **access to, correction of or deletion of your personal data**, or withdraw consent to communications, by emailing info@outerversetech.com. We will respond within a reasonable time and in line with applicable law, including India\'s Digital Personal Data Protection Act, 2023.',
        ],
      },
      {
        title: 'Data deletion',
        text: [
          'To have your data deleted, email info@outerversetech.com from the address you used with us, with the subject "Data deletion request" (include the WhatsApp phone number concerned, if any). We acknowledge requests within 3 business days and **complete deletion within 30 days**, then confirm by email. Full instructions are on our [data deletion page](/data-deletion).',
        ],
      },
      {
        title: 'Changes',
        text: [
          'We may update this policy and will change the date above when we do.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: 28 November 2026',
    intro: 'This page applies to the website outerversetech.com operated by Outerverse Tech ("OuterVerse", "we", "us"), a proprietorship registered at 322, Opera Business Hub, Near Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101, India.',
    sections: [
      {
        title: 'Acceptance',
        text: [
          'By accessing this website or engaging Outerverse Tech, you agree to these terms. If you do not agree, please do not use the site.',
        ],
      },
      {
        title: 'Services',
        text: [
          'Outerverse Tech provides software development, AI/ML, automation, design and related technology services. The scope, timelines, fees and deliverables of each engagement are set out in a separate written proposal or agreement, which **prevails over these terms in case of conflict**.',
        ],
      },
      {
        title: 'WhatsApp messaging platform',
        text: [
          'If you use our WhatsApp messaging platform, you must comply with Meta\'s WhatsApp Business Terms, WhatsApp Business Messaging Policy and Commerce Policy, and applicable law. You are responsible for **obtaining valid opt-in consent from each recipient** before messaging them, honouring opt-outs, and for the content you send. You may not use the platform for spam, unlawful, deceptive or prohibited content.',
          'Message delivery depends on Meta\'s WhatsApp Business Platform, which we do not control. We do not guarantee uninterrupted delivery, and we may suspend access if your use breaches these terms or Meta\'s policies or risks your or our account standing with Meta. Message fees charged by Meta may be passed on as set out in your plan. How we handle data is described in our [Privacy Policy](/privacy).',
        ],
      },
      {
        title: 'Payments',
        text: [
          'Fees are as agreed in the relevant proposal or invoice. Unless stated otherwise, invoices are payable within the period shown on the invoice.',
        ],
      },
      {
        title: 'Intellectual property',
        text: [
          'Website content, branding and materials are owned by Outerverse Tech unless stated otherwise. Ownership of project deliverables is as set out in the applicable agreement and **typically transfers on full payment**.',
        ],
      },
      {
        title: 'Acceptable use',
        text: [
          'You agree not to misuse the website, attempt unauthorised access, or use it for unlawful purposes.',
        ],
      },
      {
        title: 'Liability',
        text: [
          'The website is provided "as is". To the extent permitted by law, we are not liable for indirect or consequential losses arising from its use.',
        ],
      },
      {
        title: 'Governing law',
        text: [
          'These terms are **governed by the laws of India**, and the courts at Surat, Gujarat have jurisdiction.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Last updated: 28 November 2026',
    intro: 'This page applies to the website outerversetech.com operated by Outerverse Tech ("OuterVerse", "we", "us"), a proprietorship registered at 322, Opera Business Hub, Near Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101, India.',
    sections: [
      {
        title: 'What are cookies',
        text: [
          'Cookies are small files stored on your device that help a website work and understand how it is used.',
        ],
      },
      {
        title: 'How we use them',
        text: [
          'We use **essential cookies and local storage** to make the site function, and may use analytics or embedded third-party tools (such as our meeting scheduler) that set their own cookies.',
        ],
      },
      {
        title: 'Your choices',
        text: [
          'You can **block or delete cookies** in your browser settings; some features may not work as a result. Questions can be sent to info@outerversetech.com.',
        ],
      },
    ],
  },
  // Meta's WhatsApp Business Platform asks for this address (Data deletion instructions URL): keep the slug.
  'data-deletion': {
    title: 'Data Deletion',
    updated: 'Last updated: 28 November 2026',
    intro: 'This page applies to the website outerversetech.com operated by Outerverse Tech ("OuterVerse", "we", "us"), a proprietorship registered at 322, Opera Business Hub, Near Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101, India.',
    sections: [
      {
        title: 'How to request deletion',
        text: [
          'You can ask Outerverse Tech to **delete the personal data we hold about you**, including data processed through our WhatsApp messaging platform and Meta\'s WhatsApp Business Platform.',
          'Email info@outerversetech.com with the subject **"Data deletion request"**. Include your name and the email address or WhatsApp phone number (with country code) the data relates to. We may ask you to confirm your identity before we act.',
        ],
      },
      {
        title: 'What happens next',
        text: [
          'We acknowledge your request within 3 business days and **complete deletion within 30 days**, then confirm by email. If we hold your data on behalf of a business that uses our platform, we may pass your request to that business. Data we must keep by law (for example billing records) is retained only for the legally required period.',
        ],
      },
    ],
  },
}
