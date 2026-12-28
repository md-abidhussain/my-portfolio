import codingBlocksCertImg from '../assets/certificates/coding-blocks-ai-intern-2026.jpg'
import edunetCertImg from '../assets/certificates/edunet-microsoft-ai-azure-2025.jpg'
import gdgTeamCertImg from '../assets/certificates/gdg-jh-team-2024-25.jpg'
import gdscCoreCertImg from '../assets/certificates/gdsc-jh-core-2023-24.jpg'
import technozovaVolCertImg from '../assets/certificates/technozova-volunteer-2024.jpg'
import icidssdCoordCertImg from '../assets/certificates/icidssd-coordinator-2024.jpg'
import irsdVolCertImg from '../assets/certificates/irsd-volunteer-2024.jpg'

/**
 * CENTRALIZED EXPERIENCE DATA
 * Separated into:
 *   A. internships
 *   B. societies (College Societies & Volunteering — verified from uploaded certificates)
 *   C. professional (Full-time / Professional Employment)
 */

export const internships = [
  {
    id: 'coding-blocks-2026',
    org: 'Coding Blocks School of Technology',
    orgShort: 'CB',
    role: 'AI Engineer Intern',
    duration: 'Jun 1, 2026 – Jul 14, 2026',
    location: 'Remote',
    summary:
      'Developed Python-based AI application prototypes using Generative AI APIs — exploring telecom customer churn prediction, semantic research-paper intelligence over arXiv abstracts, and prompt-driven AI-integrated web workflows.',
    highlights: [
      'Built an end-to-end Telco Customer Churn notebook using Random Forest, cross-validation, ROC-AUC, and K-Means segmentation.',
      'Created the AI Research Paper Intelligence System using MiniLM embeddings, FAISS, BART summarization, KeyBERT, and NER.',
      'Evaluated practical Generative AI integration patterns and rapid prototyping workflows; earned the completion certificate.',
    ],
    technologies: ['Python', 'Generative AI APIs', 'FAISS', 'Sentence-Transformers', 'Prompt Engineering', 'scikit-learn', 'Streamlit'],
    certificateTitle: 'Certificate of Internship — AI Engineer',
    certificateDate: 'Jul 2026',
    certificateImage: codingBlocksCertImg,
    certificateVerifyUrl: null,
  },
  {
    id: 'edunet-microsoft-2025',
    org: 'Edunet Foundation × Microsoft × AICTE',
    orgShort: 'EM',
    role: 'AI Azure Intern',
    duration: 'Jun 11, 2025 – Jul 15, 2025',
    location: 'Remote',
    summary:
      'Completed a 4-week AI Azure internship, building and deploying a solo AI Interview Coach platform supporting SDE, Data Analyst, and Product Manager interview prep with role-specific question generation, voice transcription, structured LLM evaluation, and persistent authentication.',
    highlights: [
      'Designed role-specific prompt engineering workflows powered by Gemini API with structured scoring feedback out of 10.',
      'Added multi-modal input supporting text, uploaded audio transcribed via Whisper, and live microphone capture.',
      'Implemented bcrypt authentication, guest mode, SQLite persistence, and graceful error handling deployed on Streamlit Cloud.',
    ],
    technologies: ['Python', 'Streamlit', 'Gemini API', 'OpenAI Whisper', 'SQLite', 'bcrypt'],
    certificateTitle: 'Certificate of Completion — AI Azure Internship',
    certificateDate: 'Jul 2025',
    certificateImage: edunetCertImg,
    certificateVerifyUrl: null,
  },
]

/**
 * B. College Societies & Volunteering (Verified directly from uploaded certificates)
 */
export const societies = [
  {
    id: 'gdg-jh-2024-25',
    org: 'Google Developer Groups on Campus · Jamia Hamdard',
    orgShort: 'GDG',
    role: 'Team Member',
    duration: '2024 – 2025 Academic Year',
    location: 'Jamia Hamdard, New Delhi',
    summary:
      'Served as a team member of GDG on Campus Jamia Hamdard during the 2024–2025 academic year, supporting developer community initiatives and workshops.',
    highlights: [],
    technologies: ['Community', 'Events', 'Developer Advocacy'],
    certificateTitle: '2024–2025 GDG on Campus JH Team — Certificate of Completion',
    certificateDate: '2024–2025',
    certificateImage: gdgTeamCertImg,
    certificateVerifyUrl: null,
  },
  {
    id: 'gdsc-jh-2023-24',
    org: 'Google Developer Student Clubs · Jamia Hamdard',
    orgShort: 'GC',
    role: 'Core Team Member',
    duration: '2023 – 2024 Academic Year',
    location: 'Jamia Hamdard, New Delhi',
    summary:
      'Served as a core team member of GDSC Jamia Hamdard for the 2023–2024 academic year.',
    highlights: [],
    technologies: ['Student Leadership', 'Community Building'],
    certificateTitle: '2023–2024 GDSC Core Member — Certificate of Completion',
    certificateDate: '2023–2024',
    certificateImage: gdscCoreCertImg,
    certificateVerifyUrl: null,
  },
  {
    id: 'technozova-2024',
    org: 'IEEE Jamia Hamdard Student Branch · Technozova ’24',
    orgShort: 'IE',
    role: 'Student Volunteer',
    duration: 'Nov 7, 2024',
    location: 'Jamia Hamdard, New Delhi',
    summary:
      'Recognized with a Certificate of Appreciation for active volunteering during Technozova ’24 organized by the Department of CSE, SEST, and IEEE JHSB.',
    highlights: [],
    technologies: ['Event Volunteering', 'Teamwork'],
    certificateTitle: 'Certificate of Appreciation — Student Volunteer, Technozova ’24',
    certificateDate: 'Nov 7, 2024',
    certificateImage: technozovaVolCertImg,
    certificateVerifyUrl: null,
  },
  {
    id: 'irsd-volunteer-2024',
    org: 'I2OR India × Green ThinkerZ × Jamia Hamdard',
    orgShort: 'IR',
    role: 'Student Volunteer — 13th IRSD Conference',
    duration: 'May 30, 2024',
    location: 'SEST, Jamia Hamdard, New Delhi',
    summary:
      'Awarded a Certificate of Honour and Appreciation for outstanding contribution as a Student Volunteer during the 13th International Conference on Interdisciplinary Research for Sustainable Development (in association with Western Sydney University, Jamia Hamdard & IIT Bombay Spoken Tutorial).',
    highlights: [],
    technologies: ['Event Volunteering', 'Conference Support', 'Teamwork'],
    certificateTitle: 'Certificate of Honour and Appreciation — Student Volunteer, IRSD 2024',
    certificateDate: 'May 30, 2024',
    certificateImage: irsdVolCertImg,
    certificateVerifyUrl: null,
  },
  {
    id: 'icidssd-2024',
    org: 'ICIDSSD ’24 (Springer / Jamia Hamdard)',
    orgShort: 'IC',
    role: 'Student Coordinator',
    duration: 'Apr 23 – 24, 2024',
    location: 'Jamia Hamdard, New Delhi',
    summary:
      'Student Coordinator for the 4th International Conference on ICT for Digital, Smart and Sustainable Development organized by the Department of CSE, SEST.',
    highlights: [],
    technologies: ['Conference Coordination', 'Operations'],
    certificateTitle: 'ICIDSSD ’24 — Student Coordinator Certificate',
    certificateDate: 'Apr 2024',
    certificateImage: icidssdCoordCertImg,
    certificateVerifyUrl: null,
  },
]

/**
 * C. Professional Experience
 * Intentionally kept as an editable empty state until a verified full-time role is added.
 */
export const professionalExperience = []
