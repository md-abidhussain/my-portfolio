/**
 * CENTRALIZED EXPERIENCE DATA
 * Separated into:
 *   A. internships
 *   B. societies (College Societies & Volunteering)
 *   C. professional (Full-time / Professional Employment)
 *
 * To attach a certificate preview image, import it from ../assets/certificates/<file>
 * and set `certificateImage` to that import.
 */

export const internships = [
  {
    id: 'coding-blocks-2026',
    org: 'Coding Blocks School of Technology',
    orgShort: 'CB',
    role: 'AI Engineer Intern',
    duration: 'Jun 2026 – Jul 2026',
    location: 'Remote',
    summary:
      'Developed Python-based AI application prototypes using Generative AI APIs — exploring telecom customer churn prediction, semantic research-paper intelligence over arXiv abstracts, and prompt-driven AI-integrated web workflows.',
    highlights: [
      'Built an end-to-end Telco Customer Churn notebook using Random Forest, cross-validation, ROC-AUC, and K-Means segmentation.',
      'Created the AI Research Paper Intelligence System using MiniLM embeddings, FAISS, BART summarization, KeyBERT, and NER.',
      'Evaluated practical Generative AI integration patterns and rapid prototyping workflows; earned the completion certificate.',
    ],
    technologies: ['Python', 'Generative AI APIs', 'FAISS', 'Sentence-Transformers', 'Prompt Engineering', 'scikit-learn', 'Streamlit'],
    certificateTitle: 'AI Engineer Internship Certificate — Coding Blocks School of Technology',
    certificateDate: 'Jul 2026',
    certificateImage: null, // Import & link actual certificate image when added to src/assets/certificates/
    certificateVerifyUrl: null,
  },
  {
    id: 'edunet-microsoft-2025',
    org: 'Edunet Foundation × Microsoft × AICTE',
    orgShort: 'EM',
    role: 'AI Intern',
    duration: 'Jun 2025 – Jul 2025',
    location: 'Remote',
    summary:
      'Built and deployed a solo AI Interview Coach platform supporting SDE, Data Analyst, and Product Manager interview prep with role-specific question generation, voice transcription, structured LLM evaluation, and persistent user authentication.',
    highlights: [
      'Designed role-specific prompt engineering workflows powered by Gemini API with structured scoring feedback out of 10.',
      'Added multi-modal input supporting text, uploaded audio transcribed via Whisper, and live microphone capture.',
      'Implemented bcrypt authentication, guest mode, SQLite persistence, and graceful error handling deployed on Streamlit Cloud.',
    ],
    technologies: ['Python', 'Streamlit', 'Gemini API', 'OpenAI Whisper', 'SQLite', 'bcrypt'],
    certificateTitle: 'AI Intern Certificate — Edunet Foundation × Microsoft × AICTE',
    certificateDate: 'Jul 2025',
    certificateImage: null, // Import & link actual certificate image when added to src/assets/certificates/
    certificateVerifyUrl: null,
  },
]

/**
 * B. College Societies & Volunteering
 * Add verified roles here as objects with:
 * { id, org, orgShort, role, duration, location, summary, highlights: [], technologies: [] }
 */
export const societies = []

/**
 * C. Professional Experience
 * Intentionally kept as an editable empty state until a verified full-time role is added.
 */
export const professionalExperience = []
