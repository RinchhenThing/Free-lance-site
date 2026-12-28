export type Locale = 'en' | 'ne'

const en = {
  skipToContent: 'Skip to content',
  whatsappMessage: 'Hello Rinchhen, I need help with IT. Here is what I need:',
  nav: {
    label: 'Page sections',
    services: 'Services',
    howItWorks: 'How it works',
    serviceArea: 'Service area',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    cta: 'WhatsApp',
  },
  language: {
    label: 'Language',
    en: 'EN',
    ne: 'नेपाली',
  },
  hero: {
    kicker: 'Kathmandu Valley · Budhanilkantha',
    titleLead: 'Technology problems?',
    titleAccent: "Let's get them sorted.",
    subtitle:
      'IT support, networking and CCTV for businesses, schools and homes in Kathmandu Valley.',
    whatsappCta: 'WhatsApp',
    callCta: 'Call',
    photoAlt: 'Portrait of Rinchhen Thing',
    photoTag: 'KTM · NP',
    captionName: 'Rinchhen Thing',
    captionRole: 'IT support · Networking · CCTV',
  },
  services: {
    heading: 'Services',
    intro:
      'Practical help for the technology a business, school or home depends on every day.',
    groups: [
      {
        id: 'networking',
        tag: 'net',
        title: 'Networking',
        description: 'Office networks set up properly — and fixed when they are not.',
        items: [
          'Small office network setup and management',
          'Router and switch configuration',
          'LAN and Wi-Fi troubleshooting',
        ],
      },
      {
        id: 'computers',
        tag: 'pc',
        title: 'Computers',
        description: 'Diagnosis, repair and everyday support for the machines you rely on.',
        items: [
          'Troubleshooting and maintenance',
          'OS installation',
          'Hardware upgrades',
          'General IT support',
        ],
      },
      {
        id: 'security',
        tag: 'sec',
        title: 'Security and attendance',
        description: 'Cameras and attendance systems installed, configured and checked.',
        items: ['CCTV installation and configuration', 'Biometric attendance setup'],
      },
    ],
  },
  howItWorks: {
    heading: 'How it works',
    intro: 'Four clear steps from the first message to a working setup.',
    steps: [
      {
        title: 'Initial consultation',
        body: 'Tell me what is not working and what you need. We talk it through by phone, WhatsApp or email.',
      },
      {
        title: 'Quote based on the job',
        body: 'Once the problem is clear, you get a price based on what the work needs — before anything starts.',
      },
      {
        title: 'Setup or repair',
        body: 'The work is carried out at your place, on your equipment.',
      },
      {
        title: 'Testing and follow-up',
        body: 'Everything is tested and handed over working, and I follow up afterwards.',
      },
    ],
  },
  serviceArea: {
    heading: 'Service area',
    intro: 'About 50 km around Budhanilkantha, including:',
    placesLabel: 'Areas covered',
    radiusLabel: '≈ 50 km',
    baseLabel: 'Base',
    places: ['Budhanilkantha', 'Maharajgunj', 'Baneshwor', 'Boudha', 'Kamaladi'],
  },
  about: {
    heading: 'About',
    body: "I'm an aspiring IT infrastructure and networking professional interested in network administration, system administration and technical support. I work with Linux, networking, Python, Docker and Git, and have completed Cisco Networking Academy's Getting Started with Cisco Packet Tracer.",
    toolkitLabel: 'Works with',
    skills: ['Linux', 'Networking', 'Python', 'Docker', 'Git'],
    courseLabel: 'Completed course',
    courseTitle: 'Getting Started with Cisco Packet Tracer',
    courseIssuer: 'Cisco Networking Academy',
  },
  contact: {
    heading: 'Contact',
    lede: 'Tell me what needs sorting. WhatsApp is usually quickest — calling or emailing works too.',
    channels: {
      whatsapp: 'WhatsApp',
      phone: 'Phone',
      email: 'Email',
    },
    pricingNote:
      'Services are paid. After an initial consultation, the price is set by what the job needs.',
  },
  footer: {
    location: 'Budhanilkantha, Kathmandu Valley, Nepal',
    rights: 'All rights reserved.',
  },
}

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>

const ne: Dictionary = {
  skipToContent: 'मुख्य सामग्रीमा जानुहोस्',
  whatsappMessage: 'नमस्ते रिन्चेन, मलाई IT काममा सहयोग चाहिएको छ। मलाई यस्तो आवश्यकता छ:',
  nav: {
    label: 'पृष्ठका खण्डहरू',
    services: 'सेवाहरू',
    howItWorks: 'कसरी काम हुन्छ',
    serviceArea: 'सेवा क्षेत्र',
    about: 'मेरो बारेमा',
    contact: 'सम्पर्क',
    openMenu: 'मेनु खोल्नुहोस्',
    closeMenu: 'मेनु बन्द गर्नुहोस्',
    cta: 'WhatsApp',
  },
  language: {
    label: 'भाषा',
    en: 'EN',
    ne: 'नेपाली',
  },
  hero: {
    kicker: 'काठमाडौं उपत्यका · बुढानिलकण्ठ',
    titleLead: 'प्रविधिको समस्या छ?',
    titleAccent: 'लौ, समाधान गरौं।',
    subtitle:
      'काठमाडौं उपत्यकाका व्यवसाय, विद्यालय र घरहरूका लागि IT सहयोग, नेटवर्किङ र CCTV।',
    whatsappCta: 'WhatsApp',
    callCta: 'फोन',
    photoAlt: 'रिन्चेन थिङको तस्बिर',
    photoTag: 'KTM · NP',
    captionName: 'रिन्चेन थिङ',
    captionRole: 'IT सहयोग · नेटवर्किङ · CCTV',
  },
  services: {
    heading: 'सेवाहरू',
    intro:
      'व्यवसाय, विद्यालय वा घरको दैनिक काम चलिरहन जरुरी पर्ने प्रविधिका लागि व्यावहारिक सहयोग।',
    groups: [
      {
        id: 'networking',
        tag: 'net',
        title: 'नेटवर्किङ',
        description: 'अफिसको नेटवर्क राम्ररी सेटअप — र बिग्रिएमा मर्मत।',
        items: [
          'साना अफिसको नेटवर्क सेटअप र व्यवस्थापन',
          'राउटर र स्विच कन्फिगरेसन',
          'LAN र Wi-Fi समस्या समाधान',
        ],
      },
      {
        id: 'computers',
        tag: 'pc',
        title: 'कम्प्युटर',
        description: 'दैनिक काममा प्रयोग हुने कम्प्युटरको निदान, मर्मत र सहयोग।',
        items: [
          'समस्या पहिचान र मर्मत',
          'अपरेटिङ सिस्टम (OS) इन्स्टल',
          'हार्डवेयर अपग्रेड',
          'सामान्य IT सहयोग',
        ],
      },
      {
        id: 'security',
        tag: 'sec',
        title: 'सुरक्षा र हाजिरी',
        description: 'क्यामेरा र हाजिरी प्रणाली इन्स्टल, कन्फिगर र जाँच गरिन्छ।',
        items: ['CCTV इन्स्टल र कन्फिगरेसन', 'बायोमेट्रिक हाजिरी सेटअप'],
      },
    ],
  },
  howItWorks: {
    heading: 'कसरी काम हुन्छ',
    intro: 'पहिलो सन्देशदेखि काम सकिएसम्म — चार स्पष्ट चरणहरू।',
    steps: [
      {
        title: 'पहिलो छलफल',
        body: 'के काम नभएको छ र के चाहिएको छ, मलाई भन्नुहोस्। फोन, WhatsApp वा इमेलमा कुरा गरौं।',
      },
      {
        title: 'कामअनुसारको कोटेसन',
        body: 'समस्या स्पष्ट भएपछि कामको आवश्यकता हेरेर मूल्य तय हुन्छ — काम सुरु हुनुअघि नै।',
      },
      {
        title: 'सेटअप वा मर्मत',
        body: 'आवश्यक काम तपाईंकै ठाउँमा, तपाईंकै उपकरणमा गरिन्छ।',
      },
      {
        title: 'परीक्षण र फलोअप',
        body: 'सबै कुरा परीक्षण गरेर चलेको अवस्थामा हस्तान्तरण गरिन्छ, र पछि फलोअप पनि गरिन्छ।',
      },
    ],
  },
  serviceArea: {
    heading: 'सेवा क्षेत्र',
    intro: 'बुढानिलकण्ठबाट करिब ५० किमी वरपर, यी क्षेत्रहरू समेत:',
    placesLabel: 'सेवा पुग्ने ठाउँहरू',
    radiusLabel: 'करिब ५० किमी',
    baseLabel: 'आधार',
    places: ['बुढानिलकण्ठ', 'महाराजगन्ज', 'बानेश्वर', 'बौद्ध', 'कमलादी'],
  },
  about: {
    heading: 'मेरो बारेमा',
    body: 'म IT इन्फ्रास्ट्रक्चर र नेटवर्किङमा भविष्य खोज्दै गरेको पेसाकर्मी हुँ, र मलाई नेटवर्क एडमिनिस्ट्रेसन, सिस्टम एडमिनिस्ट्रेसन तथा टेक्निकल सपोर्टमा रुचि छ। म Linux, नेटवर्किङ, Python, Docker र Git मा काम गर्छु, र Cisco Networking Academy को Getting Started with Cisco Packet Tracer पूरा गरेको छु।',
    toolkitLabel: 'काम गरिने प्रविधि',
    skills: ['Linux', 'नेटवर्किङ', 'Python', 'Docker', 'Git'],
    courseLabel: 'पूरा गरेको कोर्स',
    courseTitle: 'Getting Started with Cisco Packet Tracer',
    courseIssuer: 'Cisco Networking Academy',
  },
  contact: {
    heading: 'सम्पर्क',
    lede: 'के समाधान गर्नुपर्छ, मलाई भन्नुहोस्। WhatsApp सामान्यतया छिटो हुन्छ — फोन वा इमेल पनि ठीक छ।',
    channels: {
      whatsapp: 'WhatsApp',
      phone: 'फोन',
      email: 'इमेल',
    },
    pricingNote:
      'सेवाहरू शुल्क सहितका हुन्। पहिलो छलफलपछि कामको आवश्यकताअनुसार मूल्य तय हुन्छ।',
  },
  footer: {
    location: 'बुढानिलकण्ठ, काठमाडौं उपत्यका, नेपाल',
    rights: 'सर्वाधिकार सुरक्षित।',
  },
}

export const translations: Record<Locale, Dictionary> = { en, ne }
