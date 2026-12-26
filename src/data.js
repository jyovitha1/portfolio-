export const portfolioData = {
  name: 'Pavani Pamuluri',
  location: 'Hyderabad',
  email: 'jyovitha1@gmail.com',
  github: 'https://github.com/jyovitha1',
  linkedin: 'https://linkedin.com/in/pavani-pamuluri-106a04427',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'AI & ML Student',
    description:
      'Third-year Artificial Intelligence and Machine Learning student interested in building intelligent applications using LLMs and RAG.',
  },
  about: {
    title: 'About',
    paragraphs: [
      'Third-year Artificial Intelligence and Machine Learning student with knowledge of Python, machine learning, deep learning and generative AI.',
      'Interested in building intelligent applications using LLMs and RAG.',
      'Looking for an AI/ML internship.',
    ],
  },
  projects: {
    title: 'Projects',
    items: [
      {
        name: 'PaperLens AI',
        description: 'Multimodal RAG assistant for research PDFs.',
        technologies: [
          'Python',
          'Streamlit',
          'BM25',
          'ColPali',
          'OCR fallback',
          'Citation validation',
          'Text-vs-multimodal evaluation',
        ],
        code: 'https://github.com/jyovitha1/rag_assistant',
        status: null,
      },
      {
        name: 'Explore South',
        description:
          'South India travel guide covering 59 destinations in 6 languages.',
        technologies: [
          'PWA',
          'Offline support',
          'Maps',
          'Weather',
          'Node.js',
          'Express',
          'Android build with Capacitor',
        ],
        code: null,
        status: null,
      },
      {
        name: 'EcoRoute AI',
        description:
          'Team project designing used cooking oil forecasting and pickup route planning.',
        technologies: [
          'Python',
          'Random Forest',
          'XGBoost',
          'OR-Tools',
          'Streamlit',
        ],
        code: null,
        status: 'Team project, in progress',
      },
    ],
  },
  skills: {
    title: 'Skills',
    items: [
      'Python',
      'C',
      'Java',
      'SQL',
      'Machine Learning',
      'LLMs',
      'RAG',
      'LangChain',
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Git',
      'GitHub',
    ],
    learningTitle: 'Currently learning',
    learning: ['Forward Deployed Engineering'],
  },
  achievements: {
    title: 'Achievements',
    items: [
      'HackWave 2025 — shortlisted among the top 1000 teams in a national-level 24-hour hackathon.',
      'Certifications from Deloitte and Anthropic.',
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        degree: "B.Tech CSE (AI & ML)",
        institution:
          "Vignan's Institute of Management and Technology for Women",
        period: '2024-2028',
        detail: 'CGPA 7.26',
      },
      {
        degree: 'Intermediate',
        institution: 'Gouthami Junior College, Nalgonda',
        period: '2022-2024',
        detail: '936/1000',
      },
      {
        degree: 'SSC',
        institution: 'Aakansha High School',
        period: '2022',
        detail: 'GPA 9.8',
      },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Interested in connecting or discussing an AI/ML internship?',
  },
  ui: {
    viewCode: 'View code',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    location: 'Location',
  },
}
