export const BRAND = {
  name: 'EDAPT',
  tagline: 'Empowering People and Businesses for the AI Era.',
  founded: 2017,
  website: 'https://www.edapt.me/',
  iitmUrl: 'https://iitmpravartak.edapt.me/',
  ellarkkumUrl: 'https://ellarkkumai.com',
  email: 'hello@edapt.me',
  phone: '+91 90726 16500',
  whatsappSupport: 'https://wa.me/919072616500?text=Hello%20Edapt',
  whatsappSchoolDemo:
    'https://wa.me/918138954725?text=Hi%2C%20I%20would%20like%20to%20schedule%20a%20demo%20for%20our%20school.%20Please%20provide%20more%20details%20about%20your%20AI%20education%20programs.',
  communityWhatsApp: 'https://chat.whatsapp.com/GqMRnaK38vVIASIGCxjyoM',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.youmeare.edapt&hl=en',
  googleReviewsUrl:
    'https://www.google.com/search?q=Edapt+Reviews',
  careersUrl: 'https://www.edapt.me/edapt-careers',
  blogsUrl: 'https://www.edapt.me/blogs',
  galleryUrl: 'https://www.edapt.me/gallery',
  addressLines: [
    'AI International College,',
    'Inkel City,',
    'Malappuram,',
    'Kerala 676519,',
    'India.',
  ],
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/edapt.me/',
      handle: '@edapt.me',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/edapteducation/',
      handle: 'edapteducation',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@UmerAbdussalam',
      handle: '@UmerAbdussalam',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/1E45ytxQ7D/',
      handle: 'Edapt',
    },
  ],
} as const;

export const STATS = [
  {
    value: 400000,
    suffix: '+',
    label: 'App Downloads',
    detail: 'Trusted by learners on the Edapt learning application.',
  },
  {
    value: 10000,
    suffix: '+',
    label: 'Professionals Trained',
    detail: 'Hands-on AI capability across roles and industries.',
  },
  {
    value: 2017,
    suffix: '',
    label: 'Established',
    detail: 'A consistent track record in future-focused tech education.',
    isYear: true,
  },
  {
    value: null,
    display: 'IIT Madras Pravartak',
    label: 'Exclusive Program Partnership in Kerala',
    detail: 'Technology Innovation Hub hosted by IIT Madras.',
  },
];

export const BUSINESS_AREAS = [
  {
    id: 'professionals',
    index: '01',
    title: 'AI Education for Professionals',
    description:
      'Live, hands-on programs in Applied Generative AI, Agentic AI, workflow automation, RAG systems, and AI media creation — including our Kerala-exclusive program partnership with IIT Madras Pravartak.',
    ctaLabel: 'Explore Programs',
    href: '/programs',
    image: '/images/lab-workshop-collaboration.jpg',
    tag: 'Live Cohort Learning',
  },
  {
    id: 'schools',
    index: '02',
    title: 'AI Education for Schools',
    description:
      'Hello AI replaces obsolete IT curricula with an AR-enabled K–8 textbook series, structured learning outcomes, teacher training, TechFests, and turnkey AI & Robotics Laboratories.',
    ctaLabel: 'Explore Hello AI',
    href: '/hello-ai',
    image: '/images/lab-robotics-students.jpg',
    tag: 'K–8 Ecosystem',
  },
  {
    id: 'workshops',
    index: '03',
    title: 'AI Solutions & Business Workshops',
    description:
      'Intensive online and offline workshops for founders, teams, and organizations across Kerala and the GCC — from Claude AI Mastery and Ellarkkum AI to The AI Office.',
    ctaLabel: 'View Workshops',
    href: '/workshops',
    image: '/images/ai-office.jpg',
    tag: 'Applied Transformation',
  },
];

export const IITM_PROGRAM = {
  title: 'Applied Generative AI and Agentic AI for Professionals',
  partner: 'By IIT Madras Pravartak',
  duration: '10 Weeks',
  commitment: '5–8 Hours Weekly',
  format: 'Live Hands-On Sessions',
  url: 'https://iitmpravartak.edapt.me/',
  disclaimer:
    'The certificate is officially issued under the IIT Madras ecosystem through IIT Madras Pravartak, a Government of India–recognized Technology Innovation Hub hosted by IIT Madras. It is distinct from a degree issued directly by IIT Madras.',
  highlights: [
    {
      title: 'Beginner-Friendly Learning',
      description: 'Start from fundamentals with structured, guided instruction.',
    },
    {
      title: 'No Coding Required',
      description: 'Use modern AI tools, agents, and workflows without programming.',
    },
    {
      title: 'Live Hands-On Sessions',
      description: 'Interactive expert-led classes focused on building, not passively watching.',
    },
    {
      title: 'AI Workflow Automation',
      description: 'Design repeatable automated pipelines for everyday business work.',
    },
    {
      title: 'Agent Engineering',
      description: 'Build autonomous multi-step AI agents connected to real tools.',
    },
    {
      title: 'RAG Systems',
      description: 'Connect language models to private documents and knowledge bases.',
    },
    {
      title: 'AI Media Creation',
      description: 'Produce studio-grade images, videos, voiceovers, and avatars.',
    },
    {
      title: 'Capstone & Portfolio Projects',
      description: 'Complete practical evaluated builds with dedicated mentor reviews.',
    },
  ],
  modules: [
    {
      number: '01',
      title: 'AI Foundations & Practical Prompt Engineering',
      summary:
        'Master how AI models work and engineer structured prompts for precise, dependable outputs.',
      topics: [
        'How AI models operate and how to control output quality',
        'Structured prompting: role-based, system, and chain prompts',
        'Prompting for writing, research, analysis, and decision-making',
        'Building a personal prompt library for daily work',
      ],
      deliverable: 'Industry-specific prompt library & AI-powered research workflow',
    },
    {
      number: '02',
      title: 'AI for Productivity & Media',
      summary:
        'Compress production cycles and create high-caliber visual, written, and video assets.',
      topics: [
        'AI writing for reports, proposals, emails, and documents',
        'Cinematic video generation, scene design, and storytelling',
        'Branded marketing assets, ad creative, and voiceover workflows',
        'End-to-end content pipeline: idea → script → video → post',
      ],
      deliverable: 'Complete AI content engine & promotional video ad',
    },
    {
      number: '03',
      title: 'No-Code App & Web Development',
      summary:
        'Go from idea to published web apps, landing pages, bots, and automated pipelines with zero code.',
      topics: [
        'Building fully functional websites and web apps without code',
        'Creating WhatsApp and web-based assistant bots',
        'Connecting apps to live data sources and external services',
        'Deploying and publishing functional tools publicly',
      ],
      deliverable: 'Deployed web app, assistant bot & automated lead workflow',
    },
    {
      number: '04',
      title: 'AI Agents & RAG Systems',
      summary:
        'Architect intelligent systems that retrieve private knowledge, reason, and act autonomously.',
      topics: [
        'Multi-step autonomous AI agents for business workflows',
        'Custom RAG assistants trained on your own documents',
        'Connecting agents to live workflows and external platforms',
        'Packaging and presenting AI systems professionally',
      ],
      deliverable: 'Autonomous AI agent, RAG assistant & deployable capstone portfolio',
    },
  ],
  skills: [
    'Prompt Engineering',
    'AI Workflow Automation',
    'AI Agent Building',
    'RAG System Development',
    'AI Chatbot Creation',
    'No-Code AI Development',
    'AI Avatar Generation',
    'AI Video Creation',
    'AI Image Generation',
    'Automation Tools Mastery',
    'AI Dashboard Design',
    'Micro-SaaS Prototyping',
  ],
  tools: [
    'ChatGPT',
    'Gemini',
    'Claude',
    'NotebookLM',
    'Lovable',
    'n8n',
    'Kimi',
    'HeyGen',
    'Midjourney',
    'Google Flow',
    'Google AI Studio',
    'Gamma',
    'Make',
    'ElevenLabs',
  ],
};

export const WORKSHOPS = [
  {
    id: 'claude-ai-mastery',
    mode: 'Online' as const,
    eyebrow: 'Live Online Workshop',
    title: '3-Day Live Claude AI Mastery Workshop',
    shortDesc:
      'Move beyond simple chatting. Learn how to leverage AI agents, automate repetitive work, run multi-step tasks, conduct deep research, analyze files, and build practical AI workflows.',
    features: [
      'AI agents and multi-step task automation',
      'Deep research and structured document analysis',
      'Projects, Artifacts, Skills, and connectors',
      'Reusable practical workflows for daily work',
    ],
    image: '/images/claude-workshop.png',
    ctaLabel: 'Explore Workshop',
    externalUrl: 'https://www.edapt.me/3-day-live-claude-ai-mastery-workshop',
    audience: 'Professionals, creators, analysts & managers',
  },
  {
    id: 'ellarkkum-ai',
    mode: 'Online' as const,
    eyebrow: 'AI Literacy Initiative · Malayalam',
    title: 'Ellarkkum AI Program',
    malayalamTitle: 'എല്ലാർക്കും AI',
    shortDesc:
      'A structured introductory program delivered in simple Malayalam through 10 live classes, covering AI fundamentals, practical tools, and real-world applications for work, business, and everyday life.',
    features: [
      'Clear AI fundamentals for complete beginners',
      '10 live classes taught in Malayalam',
      'Practical hands-on AI tools and assignments',
      'Real-world applications for daily work & business',
    ],
    image: '/images/ellarkkum-ai.jpg',
    ctaLabel: 'Visit Ellarkkum AI',
    externalUrl: 'https://ellarkkumai.com',
    audience: 'Beginners, students, professionals & business owners',
  },
  {
    id: 'the-ai-office',
    mode: 'Offline' as const,
    eyebrow: 'Executive Full-Day Workshop · Kerala & GCC',
    title: 'The AI Office: 12 AI Systems in One Day',
    shortDesc:
      'Build 12 practical AI systems in a single intensive day to streamline operations, automate recurring workflows, and design an AI-enabled business across finance, operations, strategy, and marketing.',
    features: [
      '12 practical business AI systems built hands-on',
      'End-to-end business workflow automation',
      'Operational optimization & productivity systems',
      'Conducted offline in Kerala and GCC hubs',
    ],
    image: '/images/ai-office.jpg',
    ctaLabel: 'Explore The AI Office',
    externalUrl: 'https://www.edapt.me/12-ai-systems-running-your-business',
    audience: 'Founders, business leaders & operational teams',
  },
];

export const HELLO_AI = {
  tagline: 'Coding Is Not Enough.',
  description:
    'Hello AI is a foundational K–8 technology program designed to replace obsolete IT classes. Rather than teaching isolated syntax, it cultivates deep technology intuition across the general-purpose technologies shaping the next decade.',
  textbooks: {
    title: 'Hello AI Textbooks',
    subtitle: 'A rigorously structured K–8 AI curriculum with AR integration and clear learning outcomes.',
    features: [
      'Comprehensive K–8 AI curriculum coverage',
      'Industry-aligned learning outcomes',
      'Hands-on projects and built-in assessments',
      'Dedicated teacher training and support included',
      'Augmented Reality integration to make concepts tangible',
      'Integrated Web & App LMS for school and home',
    ],
  },
  labs: {
    title: 'Advanced AI and Robotics Labs',
    subtitle: 'Turnkey school laboratories delivered end-to-end — hardware, software, installation, and maintenance.',
    features: [
      'Complete hardware and software lab setup',
      'Professional installation and configuration',
      'Hands-on AI, robotics, IoT & 3D printing environment',
      'Ongoing technical support and maintenance',
      'Customizable configurations tailored to each school',
      'Flagship TechFests & educator onboarding programs',
    ],
  },
  techSpectrum: [
    {
      title: 'Artificial Intelligence',
      description: 'Core intuition, real-world applications, and responsible AI literacy.',
    },
    {
      title: 'Robotics',
      description: 'Principles of mechanical design, sensors, and autonomous control.',
    },
    {
      title: 'Internet of Things (IoT)',
      description: 'How connected hardware gathers data and interacts with environments.',
    },
    {
      title: '3D Printing',
      description: 'Moving students from digital CAD ideation to physical prototyping.',
    },
    {
      title: 'VR & Augmented Reality',
      description: 'Exploring immersive spatial computing and interactive visualization.',
    },
    {
      title: 'Core Mechanics',
      description: 'Foundational engineering principles behind how real systems work.',
    },
  ],
  principalTestimonials: [
    {
      name: 'Shuhaib',
      role: 'Principal',
      school: 'Najath English Medium School, Melattur',
      quote:
        'Hello AI has transformed how our students think about technology. They are not just learning to use tools — they are understanding the principles behind them. Parents are amazed by their children’s technological intuition.',
    },
    {
      name: 'Faisal',
      role: 'Principal',
      school: 'Vidyanagar Public School, Panakkad',
      quote:
        'The comprehensive curriculum and teacher training program exceeded our expectations. Our faculty feels confident teaching advanced concepts, and student engagement has increased dramatically across all grade levels.',
    },
    {
      name: 'Neethu',
      role: 'Principal',
      school: 'MCF Public School, Kalpetta',
      quote:
        'What sets Hello AI apart is its practical approach. Students are building real projects and understanding core mechanics. We have seen a significant improvement in problem-solving skills across subjects.',
    },
  ],
};

export const LAB_GALLERY = [
  {
    src: '/images/lab-computer-modern.jpg',
    title: 'Modern AI Computing Laboratory',
    category: 'Infrastructure',
    caption: 'Ergonomic widescreen computing stations designed for collaborative AI learning.',
  },
  {
    src: '/images/lab-robotics-students.jpg',
    title: 'Hands-On Robotics Learning',
    category: 'Robotics',
    caption: 'Students collaborating with mentors to assemble and program wheeled robotics kits.',
  },
  {
    src: '/images/ai-labs.jpg',
    title: 'Futuristic School AI Lab Installation',
    category: 'Installations',
    caption: 'Custom architectural lab interiors combining technology zones and active learning pods.',
  },
  {
    src: '/images/lab-3d-printing.jpg',
    title: '3D Printing & IoT Prototyping Bench',
    category: 'Hardware',
    caption: 'Desktop fabrication, sensors, and microcontroller stations for rapid student prototyping.',
  },
  {
    src: '/images/moments-1.jpg',
    title: 'IITM Pravartak Immersion Cohort',
    category: 'Campus Immersion',
    caption: 'Professionals engaging in live faculty-led sessions and cohort project reviews.',
  },
  {
    src: '/images/lab-workshop-collaboration.jpg',
    title: 'Executive Strategy & AI Studio',
    category: 'Workshops',
    caption: 'Collaborative studio spaces tailored for applied business and educator workshops.',
  },
];

export const BOOK = {
  title: 'The Age of Intelligence',
  subtitle: 'How AI Thinks, Learns, and Changes Our World',
  author: 'Umer Abdussalam',
  authorRole: 'Founder & CEO, Edapt',
  price: '₹349',
  coverImage: '/images/age-of-intelligence.png',
  buyUrl: 'https://www.edapt.me/the-age-of-intelligence',
  intro:
    'A clear, honest guide to understanding the technology reshaping everything — written without jargon walls for curious students, parents, educators, and professionals who want clarity over hype.',
  authorBio:
    'Umer Abdussalam is the Founder & CEO of Edapt, working across India and the Middle East to translate emerging technologies into practical frameworks. He previously authored "Samanthayude Kamukanmaar" (DC Books, 2019).',
  keyTopics: [
    'What intelligence actually means and why prediction sits at its core',
    'The 70-year quest from early rules to modern neural networks',
    'How ChatGPT, Gemini, and contemporary AI systems learn from examples',
    'Vision, speech, image generation, and robots in the physical world',
    'How AI is accelerating science, medicine, and new industries',
    'The real risks, ethics, and decisions shaping the decade ahead',
  ],
};

export interface TestimonialItem {
  name: string;
  role: string;
  source: 'Google Review' | 'LinkedIn Post' | 'School Partner';
  quote: string;
  outcome?: string;
  projectTitle?: string;
  image?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Shibily Varikkodan',
    role: 'Restaurant Industry Professional',
    source: 'Google Review',
    quote:
      'I recently completed the Advanced AI Prompt Engineering and Automation Mastery course by Edapt, and I can confidently say it was one of the most transformative learning experiences I have had.',
  },
  {
    name: 'Hariharan P',
    role: 'AI Automation Architect',
    source: 'LinkedIn Post',
    quote:
      'Proud to share that I have officially completed my Advanced Prompt Engineering Certification with IIT Madras Research Park (IITMRP) and Edapt. This is not just a certificate — it is a step deeper into understanding applied AI.',
  },
  {
    name: 'Sajid Thechikotan',
    role: 'Program Graduate',
    source: 'Google Review',
    quote:
      'Delighted to complete the Advanced Prompt Engineering Certification by EDAPT and IITM Pravartak Technologies Foundation (IIT Madras). A big thanks to Edapt and my mentor for the insightful guidance.',
  },
  {
    name: 'Shuhaib',
    role: 'Principal, Najath English Medium School, Melattur',
    source: 'School Partner',
    quote:
      'Hello AI has transformed how our students think about technology. They are not just learning to use tools — they are understanding the principles behind them.',
  },
  {
    name: 'Maqbool A S',
    role: 'DevOps Engineer',
    source: 'LinkedIn Post',
    quote:
      'Happy to share that I completed the Advanced Prompt Engineering Certification conducted by Edapt in collaboration with IITM Pravartak (Technology Innovation Hub of IIT Madras).',
  },
  {
    name: 'Fazal Hussain P',
    role: 'AI Course Graduate',
    source: 'Google Review',
    quote:
      'I recently completed the AI course and had a positive learning experience. The content was well-structured and practical. I especially appreciate the continued support through regular AI updates.',
  },
];

export const STUDENT_PROJECTS = [
  {
    name: 'Adhira Vinodh',
    role: 'Product Manager',
    title: 'AI-Powered Customer Support Bot',
    description:
      'Built a RAG-based chatbot handling customer inquiries directly from company documentation.',
    metric: '40% ticket reduction',
    tags: ['RAG', 'Chatbot', 'Automation'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
  },
  {
    name: 'Alen Mathew',
    role: 'Content Creator',
    title: 'Automated Video Content Pipeline',
    description:
      'Created an end-to-end production system that generates, edits, and publishes short-form videos.',
    metric: '20 videos / week',
    tags: ['Video AI', 'Automation', 'Media'],
    image: 'https://images.unsplash.com/photo-1611532736597-de2d265fba3?w=800&h=500&fit=crop',
  },
  {
    name: 'Anas Kuttikal',
    role: 'Sales Manager',
    title: 'AI Lead Qualification System',
    description:
      'Developed an intelligent workflow system that qualifies and prioritizes incoming sales leads.',
    metric: '35% conversion lift',
    tags: ['Lead Scoring', 'Workflow', 'Business'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
  },
];

export const INSIGHTS_ARTICLES = [
  {
    id: 'agentic-workflows',
    category: 'AI Automation',
    title: 'Moving Beyond Chatbots: Designing Reliable Agentic Workflows',
    excerpt:
      'How professionals are pairing structured prompting with multi-step AI agents to turn repetitive operational work into auditable workflows.',
    image: '/images/lab-workshop-collaboration.jpg',
    readTime: '6 min read',
    href: 'https://www.edapt.me/blogs',
  },
  {
    id: 'rag-systems-business',
    category: 'Generative AI',
    title: 'Grounded Intelligence: Why RAG Matters for Organizational Knowledge',
    excerpt:
      'Connecting language models to verified internal documentation reduces guesswork and makes AI genuinely dependable for teams.',
    image: '/images/hero-campus.jpg',
    readTime: '5 min read',
    href: 'https://www.edapt.me/blogs',
  },
  {
    id: 'beyond-coding-schools',
    category: 'Education',
    title: 'Coding Is Not Enough: Building Technology Intuition in K–8 Schools',
    excerpt:
      'Why foundational exposure to AI, robotics, IoT, and systems thinking prepares young learners better than isolated syntax memorization.',
    image: '/images/lab-robotics-students.jpg',
    readTime: '7 min read',
    href: 'https://www.edapt.me/hello-ai',
  },
  {
    id: 'age-of-intelligence-guide',
    category: 'Artificial Intelligence',
    title: 'Inside The Age of Intelligence: Understanding How Modern AI Learns',
    excerpt:
      'Key ideas from Umer Abdussalam’s book exploring prediction, neural networks, and clear thinking amid rapid technological change.',
    image: '/images/age-of-intelligence.png',
    readTime: '8 min read',
    href: 'https://www.edapt.me/the-age-of-intelligence',
  },
  {
    id: 'gcc-ai-readiness',
    category: 'Business Transformation',
    title: 'Building 12 Practical AI Systems Across Finance, Operations, and Marketing',
    excerpt:
      'Lessons from executive AI Office workshops conducted across Kerala and GCC hubs for teams turning strategy into execution.',
    image: '/images/ai-office.jpg',
    readTime: '5 min read',
    href: 'https://www.edapt.me/12-ai-systems-running-your-business',
  },
  {
    id: 'modern-ai-labs',
    category: 'Technology',
    title: 'What Makes a Future-Ready School AI & Robotics Laboratory',
    excerpt:
      'From modular hardware and 3D prototyping benches to educator onboarding and maintenance — planning labs built to last.',
    image: '/images/lab-3d-printing.jpg',
    readTime: '6 min read',
    href: 'https://www.edapt.me/hello-ai',
  },
];

export const CAREERS = [
  {
    title: 'Video Editor',
    location: 'Malappuram, Kerala',
    type: 'Full Time',
    summary: 'Edit educational, marketing, and social media content aligned with Edapt’s AI learning initiatives.',
  },
  {
    title: 'Sales Executive',
    location: 'Malappuram, Kerala',
    type: 'Full Time',
    summary: 'Connect professionals and institutions with Edapt’s AI programs and school solutions.',
  },
  {
    title: 'Academic Support',
    location: 'Malappuram, Kerala',
    type: 'Internship',
    summary: 'Support live cohort learners, mentor coordination, and hands-on academic delivery.',
  },
  {
    title: 'Community & LMS Operations',
    location: 'Malappuram, Kerala',
    type: 'Internship',
    summary: 'Coordinate learning community engagement, LMS workflows, and student experience.',
  },
];

export const WORKSHOP_FAQS = [
  {
    q: 'Are Edapt AI workshops online or offline?',
    a: 'Both formats are available. Programs such as the 3-Day Live Claude AI Mastery Workshop and Ellarkkum AI are conducted online, while selected editions of The AI Office are held offline in Kerala and GCC locations.',
  },
  {
    q: 'Can participants join from the UAE or other GCC countries?',
    a: 'Yes. Online workshops are open globally, including UAE, Qatar, Saudi Arabia, and other GCC countries. Selected offline executive sessions are also hosted in GCC hubs.',
  },
  {
    q: 'What is covered in the Claude AI Mastery Workshop?',
    a: 'Participants learn practical Claude workflows including structured prompting, Projects, Artifacts, Skills, connectors, file analysis, research, and multi-step AI automation.',
  },
  {
    q: 'Who is the Ellarkkum AI Program designed for?',
    a: 'Ellarkkum AI is a beginner-friendly AI literacy initiative taught in simple Malayalam across 10 live classes with practical tools and real-world applications for everyday work and business.',
  },
  {
    q: 'How do I register or ask about upcoming workshop schedules?',
    a: 'Select any workshop card to view its dedicated page, or reach our team directly via WhatsApp at +91 90726 16500 or email hello@edapt.me for the next available cohort details.',
  },
];

export const SCHOOL_FAQS = [
  {
    q: 'How is Hello AI different from a traditional school computer curriculum?',
    a: 'Hello AI moves beyond obsolete office-software basics and syntax-only coding to build foundational technology intuition across AI, robotics, IoT, 3D printing, VR/AR, and core mechanics.',
  },
  {
    q: 'What grades does Hello AI cover?',
    a: 'Hello AI is designed as a structured K–8 ecosystem combining AR-enabled textbooks, an integrated Web & App LMS, hands-on projects, and measurable learning outcomes.',
  },
  {
    q: 'Can AI & Robotics Labs be customized for our school?',
    a: 'Yes. Edapt delivers end-to-end lab design, hardware and software installation, configuration, and ongoing technical support tailored to each school’s space and budget.',
  },
  {
    q: 'What support is included for school teachers?',
    a: 'Every partnership includes comprehensive "AI for Educators" training, onboarding workshops, curriculum resources, and support for hosting flagship school TechFests.',
  },
];

export const HOME_FAQS = [
  {
    q: 'What is Edapt and who are your programs built for?',
    a: 'Established in 2017 and headquartered in Malappuram, Kerala, Edapt is an AI education and technology company serving three main audiences: working professionals and entrepreneurs (through live AI programs and workshops), K–8 schools (through Hello AI textbooks and AI & Robotics Labs), and everyday learners beginning their AI journey.',
  },
  {
    q: 'Do I need coding experience to join the IIT Madras Pravartak–certified AI program?',
    a: 'No. The Applied Generative AI and Agentic AI for Professionals program is beginner-friendly and follows a no-coding pathway. Learners build practical workflows, AI media pipelines, RAG assistants, and agents through live, mentor-guided hands-on sessions.',
  },
  {
    q: 'Is the IIT Madras Pravartak certificate the same as an IIT Madras degree?',
    a: 'No. The certificate is not a degree issued directly by IIT Madras — it is officially issued under the IIT Madras ecosystem through IIT Madras Pravartak, a Government of India–recognized Technology Innovation Hub hosted by IIT Madras, upon completing the evaluated capstone and program requirements.',
  },
  {
    q: 'What practical AI workshops does Edapt offer?',
    a: 'Edapt conducts both online and offline practical workshops, including the 3-Day Live Claude AI Mastery Workshop (online), the Ellarkkum AI Program with 10 live classes in Malayalam (online), and The AI Office: 12 AI Systems in One Day (offline in Kerala and GCC hubs).',
  },
  {
    q: 'How can a school adopt Hello AI or set up an AI & Robotics Lab?',
    a: 'Edapt partners with schools end-to-end to implement the K–8 Hello AI curriculum (AR-enabled textbooks, Web & App LMS, assessments, and teacher training) and install customized AI & Robotics Labs with hardware, software, setup, and ongoing technical support. Schools can schedule a free consultation and demo directly with our team.',
  },
  {
    q: 'Can participants join online programs from the UAE or other GCC countries?',
    a: 'Yes. Online cohorts and workshops are accessible from anywhere, including the UAE, Qatar, Saudi Arabia, and other GCC countries. Selected offline executive sessions such as The AI Office are also hosted in GCC cities.',
  },
  {
    q: 'How do I check upcoming cohort schedules or get in touch with Edapt?',
    a: 'Visit the dedicated program or workshop page for the latest cohort details, email us at hello@edapt.me, or reach our support team on WhatsApp at +91 90726 16500.',
  },
];

export const LEGAL_CONTENT: Record<string, { title: string; updated: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective 2026',
    paragraphs: [
      'Edapt respects your privacy and collects only the contact information you intentionally share when reaching out regarding programs, workshops, school demos, or newsletter updates.',
      'We do not sell personal data to third parties. Information shared through official Edapt channels is used solely to respond to your inquiry, coordinate program enrollment, or share educational updates you opted into.',
      'For privacy questions or data removal requests, email hello@edapt.me or contact our head office at AI International College, Inkel City, Malappuram, Kerala 676519, India.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Effective 2026',
    paragraphs: [
      'All curriculum descriptions, program information, and workshop details on this website are provided for informational purposes. Official cohort schedules, fees, and enrollment terms are published on their respective program registration pages.',
      'The Applied Generative AI and Agentic AI for Professionals certificate is issued by IIT Madras Pravartak Technologies Foundation (Technology Innovation Hub hosted by IIT Madras) upon successful completion of program requirements and evaluation.',
      'All Edapt brand marks, Hello AI materials, and written content remain the property of Edapt Technologies unless otherwise attributed.',
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Effective 2026',
    paragraphs: [
      'This website uses essential browser functionality to support smooth navigation, responsive layout preferences, and accessibility settings such as reduced motion.',
      'No invasive third-party advertising trackers are required to browse program information on this website. You may clear or restrict browser storage at any time via your browser settings.',
    ],
  },
};
