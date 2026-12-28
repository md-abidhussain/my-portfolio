import portraitImg from '../assets/abid-portrait.jpg'

/**
 * CENTRALIZED PROFILE & SITE CONFIGURATION
 * Edit this file to update personal info, socials, resumes, education, and services.
 * Only set verified URLs — leave unverified/pending links as `null` so no broken links appear.
 */

export const profile = {
  name: 'Mohd Abid Hussain',
  firstName: 'Abid',
  monogram: 'AH',
  role: 'AI & Software Developer',
  tagline: 'Building reliable AI-powered products and full-stack web systems.',
  heroIntro:
    'Final-year B.Tech CSE student at Jamia Hamdard crafting LLM workflows, RAG pipelines, and full-stack web applications that ship live.',
  location: 'New Delhi, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to AI internships & development opportunities',
  email: 'abidhussain.m47@gmail.com',
  // Phone omitted from public display by default; uncomment or add if you wish to display it.
  // phone: '+91 9506574673',
  portrait: portraitImg,
  portraitAlt: 'Portrait of Mohd Abid Hussain wearing glasses and a dark blazer',

  // Optional form endpoint (e.g., Formspree URL "https://formspree.io/f/xxxxxx").
  // Leave null to use the honest mailto: fallback composer.
  contactFormEndpoint: null,

  // Three core positioning pillars
  pillars: [
    {
      index: '01',
      title: 'AI Engineering & Generative AI',
      shortTitle: 'AI & GenAI',
      description:
        'RAG pipelines, semantic search with FAISS & embeddings, schema-validated Gemini/Groq workflows, multi-agent research assistants, and Whisper voice interfaces.',
      highlights: ['RAG & Semantic Retrieval', 'LLM APIs & Prompting', 'Multi-Agent Workflows'],
    },
    {
      index: '02',
      title: 'Full Stack & Web Development',
      shortTitle: 'Full Stack',
      description:
        'End-to-end web products using React, Vite, Node.js, Express, FastAPI, MongoDB, and SQLite — with JWT authentication, RBAC, REST APIs, and cloud deployment.',
      highlights: ['React & Tailwind CSS', 'Node.js / Express / FastAPI', 'MongoDB & SQLite'],
    },
    {
      index: '03',
      title: 'Automation, Prompt Engineering & Creative Tech',
      shortTitle: 'Automation & Tech',
      description:
        'Designing prompt-driven workflows, practical no-code prototypes, UI/UX interfaces, and rapid digital experiences that turn ideas into testable tools.',
      highlights: ['Prompt Engineering', 'Workflow Automation', 'UI/UX & Rapid Prototyping'],
    },
  ],

  // About narrative paragraphs (concise, honest, student-developer positioning)
  about: {
    headlineLead: 'Turning curiosity about AI into',
    headlineAccent: 'working software.',
    paragraphs: [
      "I'm Mohd Abid Hussain, a final-year B.Tech Computer Science and Engineering student at Jamia Hamdard, New Delhi (expected graduation 2027, CGPA 8.55/10). Alongside university coursework in core CS fundamentals and DSA in Java, I'm completing the Full Stack Development program at NxtWave CCBP 4.0 Academy.",
      'My strongest work sits at the intersection of applied Generative AI and full-stack engineering — building document analyzers, semantic retrieval pipelines, multi-agent assistants, and role-based web platforms that move beyond notebooks into deployed applications.',
      "I'm actively looking for AI Engineer Intern, Software Developer, and Full Stack opportunities where I can learn from strong engineering teams, write clean code, and ship meaningful products.",
    ],
    facts: [
      { label: 'Location', value: 'New Delhi, India' },
      { label: 'Degree', value: 'B.Tech CSE (2023–2027)' },
      { label: 'CGPA', value: '8.55 / 10' },
      { label: 'Academy', value: 'NxtWave CCBP 4.0' },
    ],
  },

  education: [
    {
      institution: 'Jamia Hamdard',
      location: 'New Delhi, India',
      degree: 'B.Tech in Computer Science and Engineering',
      duration: '2023 – 2027',
      detail: 'CGPA: 8.55 / 10',
      focus: 'Core CS: Data Structures & Algorithms (Java), OOP, DBMS, Operating Systems, Computer Networks',
    },
    {
      institution: 'NxtWave CCBP 4.0 Academy',
      location: 'Online / Continuous',
      degree: 'Full Stack Development Program',
      duration: 'Ongoing',
      detail: 'Practical full-stack & emerging 4.0 technologies track',
      focus: 'Static, responsive, and dynamic web engineering, backend APIs, databases, and applied GenAI workshops',
    },
    {
      institution: 'St. Norbert School',
      location: 'Mau, India',
      degree: 'Secondary & Senior Secondary Education',
      duration: '2020 – 2022',
      detail: 'Class XII: 71.4% · Class X: 88.0%',
      focus: 'Foundation in Science and Mathematics',
    },
  ],

  // Resume PDFs supplied in public/resumes/
  resumes: [
    {
      id: 'ai-genai',
      title: 'AI / GenAI Engineer Resume',
      subtitle: 'Focused on LLM workflows, RAG pipelines, semantic retrieval & ML prototypes.',
      filename: 'Mohd_Abid_Hussain_AI_GenAI_Resume.pdf',
      url: '/resumes/Mohd_Abid_Hussain_AI_GenAI_Resume.pdf',
      highlights: ['GramSetu AI', 'Agentic Research Paper Assistant', 'Intelligent RAG HR Assistant', 'OCI AI Foundations'],
      badge: 'AI / ML Track',
    },
    {
      id: 'fullstack-swe',
      title: 'Software Development / Full Stack Resume',
      subtitle: 'Focused on end-to-end web apps, APIs, databases, auth & deployment.',
      filename: 'Mohd_Abid_Hussain_FullStack_SWE_Resume.pdf',
      url: '/resumes/Mohd_Abid_Hussain_FullStack_SWE_Resume.pdf',
      highlights: ['GramSetu AI', 'LoanLens AI', 'AI Interview Coach', 'Node.js, React, SQL & MongoDB'],
      badge: 'SDE / Full Stack Track',
    },
  ],

  // Social profiles — only verified handles have live URLs.
  // Update `url` and `verified: true` once you confirm your exact profile links.
  socials: [
    {
      id: 'email',
      label: 'Email',
      handle: 'abidhussain.m47@gmail.com',
      url: 'mailto:abidhussain.m47@gmail.com',
      verified: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'md-abidhussain',
      url: 'https://github.com/md-abidhussain',
      verified: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'mohd-abid-hussain',
      // Matches both your previous portfolio, GitHub profile README, and uploaded PDFs.
      url: 'https://www.linkedin.com/in/mohd-abid-hussain',
      verified: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@md_abid_13',
      url: 'https://x.com/md_abid_13',
      verified: true,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'Add exact profile URL',
      url: null, // Replace with your exact profile URL, e.g. https://leetcode.com/u/<username>/
      verified: false,
    },
    {
      id: 'codeforces',
      label: 'Codeforces',
      handle: 'Add exact profile URL',
      url: null, // Replace with your exact profile URL
      verified: false,
    },
    {
      id: 'nxtwave',
      label: 'NxtWave Profile',
      handle: 'Add exact profile URL',
      url: null, // Replace with your CCBP public profile URL
      verified: false,
    },
  ],

  // Collaboration / freelance services
  services: [
    {
      index: '01',
      title: 'AI Application Development',
      description:
        'Custom LLM integrations, RAG policy/document assistants, structured JSON extraction, and voice-enabled prototypes with safe fallbacks.',
    },
    {
      index: '02',
      title: 'Web Application Development',
      description:
        'Full-stack React, Node.js, Express, FastAPI, MongoDB, and SQLite applications with authentication, REST APIs, and clean deployments.',
    },
    {
      index: '03',
      title: 'Frontend Development',
      description:
        'Responsive, accessible interfaces built with React, Tailwind CSS, semantic HTML, smooth transitions, and mobile-first layouts.',
    },
    {
      index: '04',
      title: 'Automation Solutions',
      description:
        'Prompt-driven workflows and lightweight automation pipelines using tools like n8n, Make, and custom API integrations.',
    },
    {
      index: '05',
      title: 'UI/UX & Digital Experiences',
      description:
        'Clean layouts, Figma-guided interfaces, visual storytelling, and rapid proof-of-concept prototypes tailored for early products.',
    },
  ],
}
