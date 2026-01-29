import { Job } from '../types/job';

export const initialJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'TechFlow Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$140,000 - $180,000/year',
    experience: '5+ years',
    category: 'Software Development',
    description: 'We are looking for a Senior Frontend Engineer to join our growing team. You will be responsible for building and maintaining our web applications using modern technologies like React, TypeScript, and GraphQL. This is an excellent opportunity to work on challenging problems at scale.',
    responsibilities: [
      'Design and implement new features for our web platform',
      'Write clean, maintainable, and well-tested code',
      'Collaborate with designers and backend engineers',
      'Mentor junior developers and conduct code reviews',
      'Participate in architecture decisions and technical planning'
    ],
    requirements: [
      '5+ years of experience with JavaScript/TypeScript',
      'Strong proficiency with React and modern frontend tools',
      'Experience with state management solutions',
      'Understanding of web performance optimization',
      'Excellent communication and collaboration skills'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Health, dental, and vision insurance',
      'Unlimited PTO policy',
      '401(k) matching',
      'Remote work flexibility'
    ],
    tags: ['React', 'TypeScript', 'GraphQL', 'Leadership'],
    postedAt: '2024-01-15',
    deadline: '2024-02-28',
    featured: true
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'DesignHub',
    location: 'Remote · Worldwide',
    type: 'Remote',
    salary: '$100,000 - $130,000/year',
    experience: '3+ years',
    category: 'Design & Creative',
    description: 'Join our design team to create beautiful and intuitive user experiences. You will work closely with product managers and engineers to design features that delight our users.',
    responsibilities: [
      'Create user flows, wireframes, and high-fidelity mockups',
      'Conduct user research and usability testing',
      'Maintain and evolve our design system',
      'Present designs to stakeholders and incorporate feedback',
      'Collaborate with engineers during implementation'
    ],
    requirements: [
      '3+ years of product design experience',
      'Proficiency in Figma and prototyping tools',
      'Strong portfolio showcasing UX/UI work',
      'Experience with design systems',
      'Ability to work in a fast-paced environment'
    ],
    benefits: [
      'Fully remote work',
      'Flexible hours',
      'Design tool subscriptions',
      'Learning and development budget',
      'Annual team retreats'
    ],
    tags: ['Figma', 'UX', 'UI', 'Design Systems'],
    postedAt: '2024-01-18',
    deadline: '2024-03-01'
  },
  {
    id: '3',
    title: 'Backend Engineer',
    company: 'DataStream',
    location: 'New York, NY',
    type: 'Hybrid',
    salary: '$130,000 - $160,000',
    experience: '4+ years',
    category: 'Engineering',
    description: 'We are seeking a Backend Engineer to help build our real-time data processing platform. You will work on high-throughput systems that handle millions of events per second.',
    responsibilities: [
      'Design and implement scalable backend services',
      'Optimize database queries and system performance',
      'Build and maintain APIs for internal and external use',
      'Implement monitoring and alerting systems',
      'Participate in on-call rotations'
    ],
    requirements: [
      '4+ years of backend development experience',
      'Proficiency in Python, Go, or Java',
      'Experience with PostgreSQL and Redis',
      'Knowledge of distributed systems concepts',
      'Familiarity with cloud platforms (AWS/GCP)'
    ],
    benefits: [
      'Competitive compensation',
      'Hybrid work model (3 days in office)',
      'Stock options',
      'Commuter benefits',
      'Gym membership'
    ],
    tags: ['Python', 'PostgreSQL', 'AWS', 'Microservices'],
    postedAt: '2024-01-20',
    deadline: '2024-03-15'
  },
{
    id: 'google-tse-2026',
    title: 'Technical Solutions Engineer, Databases',
    company: 'Google',
    location: 'Pune, Maharashtra, India',
    type: 'Full-time',
    experience: '5+ years',
    category: 'Engineering',
    description: 'Provide technical support for Google Cloud database products.',
    responsibilities: [
      'Reading and debugging code in Java, Python, or C++',
      'Providing technical support to regional customers'
    ],
    requirements: [
      "Bachelor's degree in STEM",
      '5 years of experience in technical support'
    ],
    tags: ['Google', 'Databases', 'Pune'],
    postedAt: '2026-01-29',
    deadline: '2026-03-31'
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'GrowthLabs',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$90,000 - $120,000/year',
    experience: '4+ years',
    category: 'Marketing & SEO',
    description: 'Lead our marketing initiatives and drive customer acquisition. You will own the marketing strategy and work with a talented team to execute campaigns across multiple channels.',
    responsibilities: [
      'Develop and execute marketing strategies',
      'Manage paid advertising campaigns',
      'Analyze marketing metrics and optimize performance',
      'Collaborate with sales and product teams',
      'Manage marketing budget and vendor relationships'
    ],
    requirements: [
      '4+ years of marketing experience',
      'Experience with digital marketing channels',
      'Strong analytical and data skills',
      'Excellent written and verbal communication',
      'Experience with marketing automation tools'
    ],
    benefits: [
      'Performance bonuses',
      'Health and wellness programs',
      'Professional development stipend',
      'Casual work environment',
      'Team outings and events'
    ],
    tags: ['Digital Marketing', 'Analytics', 'Growth', 'Content'],
    postedAt: '2024-01-22',
    deadline: '2024-02-28'
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudNine',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$150,000 - $185,000',
    experience: '5+ years',
    category: 'Engineering',
    description: 'Join our infrastructure team to build and maintain our cloud platform. You will work on automating deployments, improving reliability, and scaling our systems.',
    responsibilities: [
      'Design and maintain CI/CD pipelines',
      'Manage Kubernetes clusters and containerized workloads',
      'Implement infrastructure as code',
      'Monitor system health and respond to incidents',
      'Improve developer experience and tooling'
    ],
    requirements: [
      '5+ years of DevOps/SRE experience',
      'Strong knowledge of Kubernetes and Docker',
      'Experience with Terraform or similar IaC tools',
      'Proficiency in scripting (Bash, Python)',
      'Understanding of networking and security'
    ],
    benefits: [
      'Top-tier compensation',
      'Stock options',
      'Learning budget',
      'Home office setup allowance',
      'Generous parental leave'
    ],
    tags: ['Kubernetes', 'AWS', 'Terraform', 'Docker'],
    postedAt: '2024-01-19',
    deadline: '2024-03-10',
    featured: true
  },
  {
    id: '6',
    title: 'Data Analyst',
    company: 'InsightCo',
    location: 'Chicago, IL',
    type: 'Hybrid',
    salary: '$75,000 - $95,000/year',
    experience: '2+ years',
    category: 'Data Science & Analytics',
    description: 'We are looking for a Data Analyst to help us make data-driven decisions. You will work with various teams to analyze data, create reports, and uncover insights.',
    responsibilities: [
      'Analyze large datasets to identify trends and insights',
      'Create dashboards and visualizations',
      'Write SQL queries to extract and transform data',
      'Present findings to stakeholders',
      'Collaborate with engineering on data pipeline improvements'
    ],
    requirements: [
      '2+ years of data analysis experience',
      'Strong SQL skills',
      'Experience with BI tools (Tableau, Looker, etc.)',
      'Knowledge of Python or R for analysis',
      'Strong problem-solving abilities'
    ],
    benefits: [
      'Hybrid work schedule',
      'Health insurance',
      'Professional certifications covered',
      'Mentorship program',
      'Regular team events'
    ],
    tags: ['SQL', 'Python', 'Tableau', 'Analytics'],
    postedAt: '2024-01-21',
    deadline: '2024-02-25'
  },
  {
    id: '7',
    title: 'Customer Success Manager',
    company: 'SaaSify',
    location: 'Remote · US',
    type: 'Remote',
    salary: '$80,000 - $100,000/year',
    experience: '3+ years',
    category: 'Customer Support',
    description: 'Help our customers achieve their goals with our platform. You will be the primary point of contact for a portfolio of customers, ensuring they get maximum value from our product.',
    responsibilities: [
      'Manage relationships with enterprise customers',
      'Conduct onboarding and training sessions',
      'Monitor customer health metrics and proactively address issues',
      'Identify upsell and expansion opportunities',
      'Gather customer feedback for product improvements'
    ],
    requirements: [
      '3+ years in customer success or account management',
      'Experience with SaaS products',
      'Excellent communication and presentation skills',
      'Strong problem-solving abilities',
      'Ability to manage multiple accounts simultaneously'
    ],
    benefits: [
      'Fully remote position',
      'Competitive base + commission',
      'Health and dental coverage',
      'Home office stipend',
      'Quarterly team meetups'
    ],
    tags: ['SaaS', 'Customer Success', 'Account Management', 'B2B'],
    postedAt: '2024-01-17',
    deadline: '2024-02-20'
  },
  {
    id: '8',
    title: 'Mobile Developer',
    company: 'AppWorks',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    salary: '$120,000 - $150,000',
    experience: '3+ years',
    category: 'Engineering',
    description: 'Build beautiful mobile applications for iOS and Android. You will work on our flagship app used by millions of users worldwide.',
    responsibilities: [
      'Develop and maintain mobile applications',
      'Implement new features and improve existing ones',
      'Ensure app performance and responsiveness',
      'Collaborate with designers on UI implementation',
      'Write unit and integration tests'
    ],
    requirements: [
      '3+ years of mobile development experience',
      'Proficiency in React Native or Flutter',
      'Experience with native iOS or Android development is a plus',
      'Understanding of mobile app architecture',
      'Published apps in App Store or Google Play'
    ],
    benefits: [
      'Creative and collaborative environment',
      'Latest development hardware',
      'Conference attendance budget',
      'Flexible work hours',
      'Pet-friendly office'
    ],
    tags: ['React Native', 'iOS', 'Android', 'Mobile'],
    postedAt: '2024-01-23',
    deadline: '2024-03-05'
  },
  {
    id: '9',
    title: '3D Character Artist',
    company: 'GameForge Studios',
    location: 'Remote · Worldwide',
    type: 'Contract',
    salary: '$60 - $85/hour',
    experience: '3+ years',
    category: '3D Modeling & Animation',
    description: 'We are looking for a talented 3D Character Artist to create high-quality game characters for our upcoming AAA title. You will work with concept artists and technical artists to bring characters to life.',
    responsibilities: [
      'Create high-quality 3D character models from concept art',
      'Develop textures and materials using PBR workflow',
      'Optimize models for real-time rendering',
      'Collaborate with rigging and animation teams',
      'Iterate based on art direction feedback'
    ],
    requirements: [
      '3+ years of professional 3D character modeling experience',
      'Expert knowledge of Maya, Blender, or 3ds Max',
      'Strong understanding of anatomy and form',
      'Experience with Substance Painter and ZBrush',
      'Portfolio demonstrating character work'
    ],
    benefits: [
      'Flexible contract hours',
      'Work from anywhere',
      'Opportunity to work on AAA title',
      'Collaborative creative environment'
    ],
    tags: ['3D Modeling', 'Character Art', 'ZBrush', 'Maya', 'Game Development'],
    postedAt: '2024-01-24',
    deadline: '2024-03-20'
  },
  {
    id: '10',
    title: 'Technical Copywriter',
    company: 'ContentWorks',
    location: 'Remote · US/Canada',
    type: 'Full-time',
    salary: '$70,000 - $90,000/year',
    experience: '2+ years',
    category: 'Copywriting',
    description: 'Join our content team to create compelling technical documentation, blog posts, and marketing materials for SaaS products. You will translate complex technical concepts into clear, engaging content.',
    responsibilities: [
      'Write technical blog posts and whitepapers',
      'Create product documentation and user guides',
      'Develop marketing copy for landing pages',
      'Interview subject matter experts',
      'Edit and proofread content from other writers'
    ],
    requirements: [
      '2+ years of technical writing experience',
      'Background in software or technology',
      'Excellent written and verbal communication',
      'Ability to understand and explain complex topics',
      'SEO knowledge is a plus'
    ],
    benefits: [
      'Remote-first company',
      'Professional development budget',
      'Health and dental insurance',
      'Flexible work hours',
      'Annual company retreat'
    ],
    tags: ['Technical Writing', 'Copywriting', 'SaaS', 'Content Marketing', 'SEO'],
    postedAt: '2024-01-25',
    deadline: '2024-03-10',
    featured: true
  },
  {
    id: '11',
    title: 'Spanish-English Translator',
    company: 'GlobalLingua',
    location: 'Remote · Worldwide',
    type: 'Part-time',
    salary: '$30 - $45/hour',
    experience: '3+ years',
    category: 'Writing & Translation',
    description: 'We are seeking experienced Spanish-English translators to work on various translation projects including legal documents, marketing materials, and technical content.',
    responsibilities: [
      'Translate documents from Spanish to English and vice versa',
      'Maintain consistency in terminology and style',
      'Proofread and edit translated content',
      'Collaborate with project managers on deadlines',
      'Research industry-specific terminology'
    ],
    requirements: [
      'Native or near-native fluency in Spanish and English',
      '3+ years of professional translation experience',
      'Bachelor\'s degree in Translation, Linguistics, or related field',
      'Experience with CAT tools (SDL Trados, MemoQ)',
      'Specialization in legal or technical translation preferred'
    ],
    benefits: [
      'Flexible part-time hours',
      'Work remotely from anywhere',
      'Consistent project flow',
      'Competitive hourly rates'
    ],
    tags: ['Translation', 'Spanish', 'English', 'Linguistics', 'Localization'],
    postedAt: '2024-01-26',
    deadline: '2024-03-30'
  },
  {
    id: '12',
    title: 'Motion Graphics Designer',
    company: 'CreativeMotion',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    salary: '$75,000 - $95,000/year',
    experience: '3+ years',
    category: 'Video & Photography',
    description: 'Create stunning motion graphics and animations for commercials, social media, and branded content. Work with a creative team on high-profile client projects.',
    responsibilities: [
      'Design and animate motion graphics for video content',
      'Create storyboards and style frames',
      'Collaborate with video editors and creative directors',
      'Develop brand animation templates',
      'Manage multiple projects simultaneously'
    ],
    requirements: [
      '3+ years of motion graphics experience',
      'Expert proficiency in After Effects and Cinema 4D',
      'Strong design and animation skills',
      'Knowledge of Adobe Creative Suite',
      'Portfolio showcasing motion design work'
    ],
    benefits: [
      'Creative studio environment',
      'High-profile client projects',
      'Latest creative software and hardware',
      'Health insurance',
      'Paid time off'
    ],
    tags: ['Motion Graphics', 'After Effects', 'Animation', 'Video Production', 'Cinema 4D'],
    postedAt: '2024-01-27',
    deadline: '2024-03-15'
  }
];

export const categories = [
  'Software Development',
  'Engineering',
  'Design & Creative',
  '3D Modeling & Animation',
  'Writing & Translation',
  'Copywriting',
  'Marketing & SEO',
  'Sales & Business Dev',
  'Customer Support',
  'Finance & Accounting',
  'Video & Photography',
  'Audio & Music',
  'Data Science & Analytics',
  'Project Management',
  'Legal & Consulting',
  'Administrative',
  'Other'
];

export const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Hybrid'];

export const experienceLevels = ['Entry Level', '1-2 years', '2+ years', '3+ years', '4+ years', '5+ years', '7+ years', '10+ years'];
