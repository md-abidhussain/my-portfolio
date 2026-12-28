import gramsetuPreview from '../assets/projects/gramsetu-dash.jpg'
import loanlensPreview from '../assets/projects/loanlens-preview.jpg'
import interviewPreview from '../assets/projects/interview-coach-preview.jpg'
import airwearPreview from '../assets/projects/airwear-preview.jpg'

/**
 * CENTRALIZED PROJECTS DATA
 * Add, edit, or reorder projects here without modifying any React components.
 *
 * Development Labels (keep transparent and accurate):
 * - 'Independent Build'
 * - 'Collaborative Project'
 * - 'Guided Internship Project'
 * - 'Workshop Project'
 * - 'No-Code Prototype'
 * - 'College Minor Project'
 */

export const DEVELOPMENT_LABELS = [
  'Independent Build',
  'Collaborative Project',
  'Guided Internship Project',
  'College Minor Project',
  'Workshop Project',
  'No-Code Prototype',
]

export const PROJECT_CATEGORIES = [
  'All',
  'AI / ML',
  'Full Stack',
  'Frontend',
  'No-Code / Vibe-Coded',
  'Workshop',
  'College / Academic',
]

/**
 * SELECTED WORK — 5 Flagship Projects shown in the main editorial showcase.
 * All links are verified from github.com/md-abidhussain and uploaded resumes.
 */
export const featuredProjects = [
  {
    id: 'gramsetu-ai',
    number: '01',
    name: 'GramSetu AI',
    subtitle: 'Civic Infrastructure Monitoring & Audit Platform',
    year: '2026',
    category: 'Full Stack',
    devLabel: 'Collaborative Project',
    context: 'NxtWave Idea2Impact Offline Finale (Hyderabad)',
    teamNote:
      'Collaborative team project built with teammates during the NxtWave Idea2Impact Offline Finale.',
    contribution:
      'Team lead and full-stack lead: contributed to system architecture, JWT authentication & RBAC, token revocation and rate limiting, Gemini document/image analysis workflows with schema-validated JSON and bounded retries, FastAPI inference service integration, and testing.',
    problem:
      'Local public infrastructure reporting often suffers from delayed paper grievances, missing ground-truth evidence, opaque tender documents, and weak contractor accountability.',
    solution:
      'A closed-loop GovTech platform connecting citizens, municipal authorities, field inspectors, and contractors. Citizens submit geo-tagged photos (EXIF stripped for privacy), inspectors verify defects on-site, and AI assists with both road defect detection and tender PDF compliance extraction.',
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'FastAPI', 'YOLOv8 ONNX', 'Docker'],
    features: [
      'Closed-loop grievance state machine (Submitted → UnderReview → InspectorAssigned → Accepted/Rejected → Resolved)',
      'Dual visual verification: Gemini Vision context analysis + FastAPI YOLOv8 ONNX defect detection service',
      'Tender PDF intelligence extracting liability periods, milestones, and penalty clauses with fallback safety',
      'JWT + HttpOnly cookie auth, RBAC across roles, contractor scorecards (0–100), and PDF audit reports',
    ],
    architecture: [
      { stage: 'Client', label: 'React + Vite UI', detail: 'Citizen, Inspector & Official Views' },
      { stage: 'API', label: 'Express + RBAC', detail: 'JWT Cookies & State Machine' },
      { stage: 'AI', label: 'Gemini + FastAPI', detail: 'Tender JSON & YOLOv8 ONNX' },
      { stage: 'Data', label: 'MongoDB & PDFKit', detail: 'Sanitized Storage & Reports' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/GramSetu',
    liveUrl: 'https://gramsetu-india.vercel.app',
    previewImage: gramsetuPreview,
    accent: '#38e1ff',
  },
  {
    id: 'loanlens-ai',
    number: '02',
    name: 'LoanLens AI',
    subtitle: 'Financial Document & Loan Agreement Analyzer',
    year: '2026',
    category: 'Full Stack',
    devLabel: 'Independent Build',
    context: 'AI Hackathon 2026 Prototype',
    teamNote: null,
    contribution:
      'Designed, built, and deployed end-to-end: PDF/image ingestion pipeline, Gemini schema-validated prompt design, APR estimation and risk flag logic, SQLite persistence with auto-migration, UI with dark/light theme, and Render deployment.',
    problem:
      'Loan agreements bury penalty clauses, compounding structures, and hidden fees inside dense legal text that everyday borrowers struggle to parse before signing.',
    solution:
      'A full-stack analyzer where users upload a PDF or image agreement to receive a plain-language summary, estimated effective APR, risk & red-flag alerts, a 0–100 loan health score, and practical negotiation suggestions — plus persistent scan history.',
    techStack: ['Node.js', 'Express.js', 'SQLite', 'Gemini API', 'Bootstrap', 'Render'],
    features: [
      'Uploads PDF & image loan agreements with three fictional demo agreements (Low, Medium, Predatory Risk)',
      'Structured LLM output: plain-language summary, loan type detection, effective APR estimate, and health score (0–100)',
      'Risk & red-flag clause detection paired with actionable negotiation recommendations',
      'Downloadable analysis report and persistent scan history dashboard stored in SQLite',
    ],
    architecture: [
      { stage: 'Input', label: 'PDF / Image Upload', detail: 'Agreement Text Extraction' },
      { stage: 'Server', label: 'Node.js + Express', detail: 'Validation & Prompt Routing' },
      { stage: 'LLM', label: 'Gemini Flash Lite', detail: 'Schema-Validated JSON Output' },
      { stage: 'Store', label: 'SQLite History', detail: 'Auto-Migration & PDF Report' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/LoanLensAI',
    liveUrl: 'https://loanlens-ai.onrender.com',
    previewImage: loanlensPreview,
    accent: '#6ea8fe',
  },
  {
    id: 'ai-interview-coach',
    number: '03',
    name: 'AI Interview Coach',
    subtitle: 'Multi-Modal Mock Interview & Feedback Platform',
    year: '2025',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    context: 'Edunet Foundation × Microsoft × AICTE Internship',
    teamNote:
      'Built as a solo project during the Edunet Foundation × Microsoft × AICTE AI Internship (Jun–Jul 2025).',
    contribution:
      'Solo implementation of idea, architecture, authentication, prompt engineering, multi-modal audio transcription, SQLite persistence, graceful error handling, and Streamlit Cloud deployment.',
    problem:
      'Job seekers preparing for SDE, Data Analyst, and PM roles rarely get timely, structured feedback on both what they say and how clearly they explain it.',
    solution:
      'A multi-modal mock interview web app generating role-specific questions with Gemini 2.5 Flash. Candidates respond via text, uploaded audio (MP3/WAV/M4A), or live microphone, receive Whisper transcripts, and get structured feedback scored out of 10.',
    techStack: ['Python', 'Streamlit', 'Gemini 2.5 Flash', 'OpenAI Whisper', 'SQLite', 'bcrypt', 'pydub'],
    features: [
      'Three answer modes: typed text, uploaded audio transcribed via Whisper, and live microphone input',
      'Role-specific question generation for SDE, Data Analyst, Product Manager, and custom roles',
      'Structured evaluation covering knowledge, clarity, relevance, and a score out of 10',
      'bcrypt-hashed authentication, guest mode, SQLite user persistence, and friendly API failure fallbacks',
    ],
    architecture: [
      { stage: 'UI', label: 'Streamlit App', detail: 'Auth, Guest Mode & Routing' },
      { stage: 'Voice', label: 'Whisper / Live Mic', detail: 'Audio-to-Text Transcription' },
      { stage: 'LLM', label: 'Gemini 2.5 Flash', detail: 'Questions & Rubric Scoring' },
      { stage: 'Data', label: 'SQLite + bcrypt', detail: 'Salted Password Auth Store' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/AI-Interview-Coach',
    liveUrl: 'https://ai-interview-coach-6122005.streamlit.app',
    previewImage: interviewPreview,
    accent: '#5eead4',
  },
  {
    id: 'intelligent-rag-hr',
    number: '04',
    name: 'Intelligent RAG HR Assistant',
    subtitle: 'Grounded Policy Retrieval & Q&A Pipeline',
    year: '2026',
    category: 'AI / ML',
    devLabel: 'Independent Build',
    context: 'NxtWave GenAI RAG Competition (Kaggle)',
    teamNote: null,
    contribution:
      'Implemented the complete RAG pipeline from PDF loading and chunking through MiniLM embeddings, FAISS indexing, top-3 similarity retrieval, context-grounded prompting, and Groq LLM answer generation. Achieved an 81.81 public score and ranked 33rd on Kaggle.',
    problem:
      'General-purpose LLMs frequently hallucinate company-specific policies when answering employee HR questions without grounded retrieval.',
    solution:
      'A Retrieval-Augmented Generation pipeline indexing 39 HR policy PDFs into 107 semantic chunks using MiniLM embeddings and FAISS, retrieving the top-3 most relevant chunks to ground Groq LLM answers strictly in policy text.',
    techStack: ['Python', 'LangChain', 'FAISS', 'HuggingFace MiniLM', 'PyPDF', 'Groq LLM', 'Jupyter'],
    features: [
      'End-to-end ingestion across 39 HR policy PDFs producing 107 semantic chunks',
      'Dense embeddings via HuggingFace MiniLM indexed in a FAISS vector store',
      'Top-3 similarity retrieval feeding context-aware prompts to Groq LLM inference',
      'Achieved 81.81 public score (33rd rank) in the NxtWave GenAI RAG Kaggle competition',
    ],
    architecture: [
      { stage: 'Ingest', label: '39 HR Policy PDFs', detail: 'PyPDF Load → 107 Chunks' },
      { stage: 'Embed', label: 'MiniLM Embeddings', detail: 'Dense Semantic Vectors' },
      { stage: 'Index', label: 'FAISS Top-3', detail: 'Similarity Context Retrieval' },
      { stage: 'Gen', label: 'Groq LLM Prompt', detail: 'Grounded Policy Answer' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/Intelligent-RAG-HR-Chatbot',
    liveUrl: null,
    previewImage: null,
    accent: '#38bdf8',
  },
  {
    id: 'agentic-research-assistant',
    number: '05',
    name: 'Agentic AI Research Paper Assistant',
    subtitle: 'Multi-Agent arXiv Discovery & Analysis Pipeline',
    year: '2026',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    context: 'Evolution of Coding Blocks Internship Project 2',
    teamNote:
      'Built as an agentic evolution of the AI Research Paper Intelligence System developed during the Coding Blocks AI Engineer Internship.',
    contribution:
      'Designed the five-agent sequential workflow (Planner, Search, Analysis, Summary, Recommendation), FAISS semantic search over 50,000 arXiv ML abstracts, structured metadata parsing with Gemini, local BART/KeyBERT fallback mode, and Streamlit dashboard.',
    problem:
      'Flat keyword search forces researchers to manually split complex topics, scan dozens of abstracts, extract contributions, and hunt down related work one paper at a time.',
    solution:
      'Five specialized agents collaborate in sequence over a local FAISS index of 50,000 arXiv Machine Learning abstracts to plan queries, deduplicate candidates, extract structured metadata, summarize contributions, and recommend related papers.',
    techStack: ['Python', 'Gemini API', 'Sentence-Transformers', 'FAISS', 'Streamlit', 'BART', 'KeyBERT'],
    features: [
      'Planner, Search, Analysis, Summary, and Recommendation agents running sequentially',
      'Semantic retrieval over 50,000 arXiv ML abstracts via Sentence-Transformers & FAISS',
      'Interactive Streamlit dashboard revealing intermediate reasoning & outputs of each agent',
      'Dual execution mode: local BART & KeyBERT fallback when no Gemini API key is configured',
    ],
    architecture: [
      { stage: 'Plan', label: 'Planner Agent', detail: 'Strategy & Sub-Queries' },
      { stage: 'Search', label: 'FAISS (50k arXiv)', detail: 'Deduplicated Candidates' },
      { stage: 'Parse', label: 'Analysis Agent', detail: 'Title, Authors & Keywords' },
      { stage: 'Synth', label: 'Summary & Recs', detail: 'Gemini / BART + Similar' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/Agentic-AI-Research-Paper-Assistant',
    liveUrl: null,
    previewImage: null,
    accent: '#818cf8',
  },
  {
    id: 'air-wear',
    number: '06',
    name: 'Air-Wear',
    subtitle: 'Smart Weather & AQI Lifestyle Dashboard',
    year: '2026',
    category: 'College / Academic',
    devLabel: 'College Minor Project',
    context: 'College Minor Project · Jamia Hamdard',
    teamNote: null,
    contribution:
      'Designed and built the real-time environmental dashboard, rule-based health/fashion/skincare recommendation engine, guest access flow, and GitHub Pages deployment.',
    problem:
      'Raw weather and AQI numbers rarely translate into clear, immediate clothing, health, and skincare decisions for daily commuters.',
    solution:
      'A responsive lifestyle dashboard consuming live weather and AQI API data for New Delhi to generate actionable health directives, fashion metrics, and skincare recommendations using clean rule-based logic.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Weather API', 'AQI API', 'GitHub Pages'],
    features: [
      'Real-time temperature, Air Quality Index (AQI), humidity, and UV index dashboard cards',
      'Rule-based Health Directives, Fashion Metrics, and Skincare Protocol recommendations',
      'Guest mode ("View as Guest") for instant access without forced sign-in',
      'Built and submitted as a College Minor Project at Jamia Hamdard',
    ],
    architecture: [
      { stage: 'API', label: 'Weather & AQI Fetch', detail: 'Real-Time City Telemetry' },
      { stage: 'Engine', label: 'Rule-Based Logic', detail: 'Health, Outfit & Skincare Rules' },
      { stage: 'Access', label: 'Auth / Guest Flow', detail: 'Instant Preview Protocol' },
      { stage: 'UI', label: 'Responsive Dashboard', detail: 'Cards, Alerts & Refresh Control' },
    ],
    githubUrl: 'https://github.com/md-abidhussain/air-wear',
    liveUrl: 'https://md-abidhussain.github.io/air-wear/',
    previewImage: airwearPreview,
    accent: '#38e1ff',
  },
]

/**
 * COMPLETE PROJECT LIBRARY — searchable and filterable by category & devLabel.
 * Every URL is verified from GitHub, your existing portfolio, or uploaded resumes.
 * Items with `url: null` are honest editable placeholders ready for your real links.
 */
export const projectLibrary = [
  // --- A. AI / Machine Learning ---
  {
    id: 'lib-rag-hr',
    name: 'Intelligent RAG HR Assistant',
    category: 'AI / ML',
    devLabel: 'Independent Build',
    year: '2026',
    summary:
      'RAG pipeline over 39 HR policy PDFs (107 chunks) using MiniLM embeddings, FAISS top-3 retrieval, and Groq LLM. 81.81 public score / 33rd rank (NxtWave Kaggle).',
    tech: ['Python', 'LangChain', 'FAISS', 'MiniLM', 'Groq'],
    githubUrl: 'https://github.com/md-abidhussain/Intelligent-RAG-HR-Chatbot',
    liveUrl: null,
    featured: true,
  },
  {
    id: 'lib-agentic-paper',
    name: 'Agentic AI Research Paper Assistant',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    year: '2026',
    summary:
      'Five-agent workflow (Planner, Search, Analysis, Summary, Recommendation) over 50,000 arXiv ML abstracts with FAISS and Gemini plus BART/KeyBERT local fallback.',
    tech: ['Python', 'Gemini', 'FAISS', 'Sentence-Transformers', 'Streamlit'],
    githubUrl: 'https://github.com/md-abidhussain/Agentic-AI-Research-Paper-Assistant',
    liveUrl: null,
    featured: true,
  },
  {
    id: 'lib-interview-coach',
    name: 'AI Interview Coach',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    year: '2025',
    summary:
      'Multi-modal mock interview app (text, audio upload, live mic) with Whisper transcription, Gemini 2.5 Flash rubric scoring, bcrypt auth, and SQLite.',
    tech: ['Python', 'Streamlit', 'Gemini', 'Whisper', 'SQLite'],
    githubUrl: 'https://github.com/md-abidhussain/AI-Interview-Coach',
    liveUrl: 'https://ai-interview-coach-6122005.streamlit.app',
    featured: true,
  },
  {
    id: 'lib-paper-intel',
    name: 'AI Research Paper Intelligence System',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    year: '2026',
    summary:
      'Semantic search engine over 50,000 arXiv abstracts with MiniLM vectors, FAISS cosine search, BART summarization, KeyBERT keywords, and NER.',
    tech: ['Python', 'FAISS', 'BART', 'KeyBERT', 'Streamlit'],
    githubUrl: 'https://github.com/md-abidhussain/AI-Research-Paper-Intelligence-System',
    liveUrl: null,
    featured: false,
  },
  {
    id: 'lib-churn',
    name: 'Telco Customer Churn Prediction',
    category: 'AI / ML',
    devLabel: 'Guided Internship Project',
    year: '2026',
    summary:
      'End-to-end ML notebook with EDA, cleaning, Random Forest classification, cross-validation, ROC-AUC evaluation, and K-Means customer segmentation.',
    tech: ['Python', 'scikit-learn', 'Random Forest', 'K-Means', 'Pandas'],
    githubUrl: 'https://github.com/md-abidhussain/teleco-customer-churn-prediction',
    liveUrl: null,
    featured: false,
  },
  {
    id: 'lib-voice-notes',
    name: 'Voice Notes AI',
    category: 'AI / ML',
    devLabel: 'Independent Build',
    year: '2026',
    summary:
      'Flask app that transcribes audio locally with faster-whisper and uses Gemini to output a clean summary plus priority-tagged action items (High/Medium/Low).',
    tech: ['Python', 'Flask', 'faster-whisper', 'Gemini API'],
    githubUrl: 'https://github.com/md-abidhussain/voice-notes-ai',
    liveUrl: null,
    featured: false,
  },

  // --- B. Full Stack Applications ---
  {
    id: 'lib-gramsetu',
    name: 'GramSetu AI',
    category: 'Full Stack',
    devLabel: 'Collaborative Project',
    year: '2026',
    summary:
      'GovTech infrastructure audit platform combining React, Node.js, MongoDB, Gemini tender intelligence, and FastAPI YOLOv8 ONNX defect detection.',
    tech: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/md-abidhussain/GramSetu',
    liveUrl: 'https://gramsetu-india.vercel.app',
    featured: true,
  },
  {
    id: 'lib-loanlens',
    name: 'LoanLens AI',
    category: 'Full Stack',
    devLabel: 'Independent Build',
    year: '2026',
    summary:
      'Loan agreement analyzer extracting effective APR, red-flag clauses, 0–100 health score, and negotiation tips with SQLite scan history on Render.',
    tech: ['Node.js', 'Express.js', 'SQLite', 'Gemini API', 'Bootstrap'],
    githubUrl: 'https://github.com/md-abidhussain/LoanLensAI',
    liveUrl: 'https://loanlens-ai.onrender.com',
    featured: true,
  },
  {
    id: 'lib-donorx',
    name: 'DonorX',
    category: 'Full Stack',
    devLabel: 'Collaborative Project',
    year: '2026',
    summary:
      'Blood-donor request board built during the 24-hour Technozova 6.0 hackathon with urgency ranking, auto-expiring posts, and rule-based anti-fake checks.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    githubUrl: 'https://github.com/md-abidhussain/donorx',
    liveUrl: 'https://md-abidhussain.github.io/donorx/',
    featured: false,
  },

  // --- C. Frontend Development ---
  {
    id: 'lib-airwear',
    name: 'Air-Wear Dashboard',
    category: 'College / Academic',
    devLabel: 'College Minor Project',
    year: '2026',
    summary:
      'College Minor Project: smart lifestyle & clothing recommendation dashboard driven by live weather and AQI API data using rule-based JavaScript logic.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Weather & AQI API'],
    githubUrl: 'https://github.com/md-abidhussain/air-wear',
    liveUrl: 'https://md-abidhussain.github.io/air-wear/',
    featured: true,
  },
  {
    id: 'lib-wanderlust',
    name: 'Wanderlust India',
    category: 'Frontend',
    devLabel: 'Independent Build',
    year: '2026',
    summary:
      'Responsive single-page tourism experience highlighting Indian destinations with Bootstrap carousels and smooth JavaScript view navigation.',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/md-abidhussain/Wanderlust-India',
    liveUrl: 'https://md-abidhussain.github.io/Wanderlust-India/',
    featured: false,
  },
  {
    id: 'lib-foodmunch',
    name: 'FoodMunch (Responsive)',
    category: 'Frontend',
    devLabel: 'Workshop Project',
    year: '2024',
    summary:
      'Responsive restaurant & food ordering interface showcasing mobile-first grid layouts, menu cards, and clean visual hierarchy.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    githubUrl: null,
    liveUrl: 'https://foodmunchah.ccbp.tech',
    featured: false,
  },
  {
    id: 'lib-tourism',
    name: 'Tourism Static Page',
    category: 'Frontend',
    devLabel: 'Workshop Project',
    year: '2024',
    summary:
      'Static promotional tourism site designed during NxtWave CCBP foundational frontend coursework with structured cards and visual sections.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    githubUrl: null,
    liveUrl: 'https://indiatoura.ccbp.tech',
    featured: false,
  },

  // --- D. No-Code / Vibe-Coded (Editable placeholders — add live URLs when ready) ---
  {
    id: 'lib-lovable-slot',
    name: 'Lovable Prototype Slot',
    category: 'No-Code / Vibe-Coded',
    devLabel: 'No-Code Prototype',
    year: 'Editable',
    summary:
      'Placeholder entry for your Lovable vibe-coded prototype. Add the live URL, description, and screenshot in src/data/projects.js.',
    tech: ['Lovable', 'Rapid Prototyping'],
    githubUrl: null,
    liveUrl: null,
    placeholder: true,
    featured: false,
  },
  {
    id: 'lib-wegic-slot',
    name: 'Wegic Prototype Slot',
    category: 'No-Code / Vibe-Coded',
    devLabel: 'No-Code Prototype',
    year: 'Editable',
    summary:
      'Placeholder entry for your Wegic web experience. Update src/data/projects.js with your published link and build notes.',
    tech: ['Wegic', 'No-Code Web'],
    githubUrl: null,
    liveUrl: null,
    placeholder: true,
    featured: false,
  },
  {
    id: 'lib-botpress-slot',
    name: 'Botpress Assistant Slot',
    category: 'No-Code / Vibe-Coded',
    devLabel: 'No-Code Prototype',
    year: 'Editable',
    summary:
      'Placeholder entry for your Botpress conversational bot. Add your flow summary and share link in src/data/projects.js.',
    tech: ['Botpress', 'Conversational AI'],
    githubUrl: null,
    liveUrl: null,
    placeholder: true,
    featured: false,
  },

  // --- E. Workshop Projects ---
  {
    id: 'lib-zomato-clone',
    name: 'Zomato Clone',
    category: 'Workshop',
    devLabel: 'Workshop Project',
    year: '2024',
    summary:
      'Static food-delivery interface clone built with HTML, CSS, and Bootstrap during the NxtWave Growth Cycle (GC) 1 Buildathon.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    githubUrl: 'https://github.com/md-abidhussain/Zomato-clone',
    liveUrl: 'https://zclone.ccbp.tech',
    featured: false,
  },
  {
    id: 'lib-novaqualify',
    name: 'NovaQualify',
    category: 'Workshop',
    devLabel: 'Independent Build',
    year: '2025',
    summary:
      'TypeScript web application deployed on Vercel. Add detailed README description and screenshot notes in src/data/projects.js.',
    tech: ['TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/md-abidhussain/NovaQualify',
    liveUrl: 'https://nova-qualify.vercel.app',
    featured: false,
  },

  // --- F. College / Academic Projects ---
  {
    id: 'lib-hackjmi',
    name: 'HackJMI 2024 — WeTravel',
    category: 'College / Academic',
    devLabel: 'Collaborative Project',
    year: '2024',
    summary:
      'Responsive travel web application built during Jamia Millia Islamia’s HackJMI hackathon with custom CSS layouts and UI sections.',
    tech: ['HTML', 'CSS', 'Responsive Design'],
    githubUrl: 'https://github.com/md-abidhussain/Hack-JMI_2024',
    liveUrl: null,
    featured: false,
  },
  {
    id: 'lib-dsa-java',
    name: 'DSA in Java',
    category: 'College / Academic',
    devLabel: 'Independent Build',
    year: '2026',
    summary:
      'Structured Data Structures & Algorithms practice repository in Java, organized by topic for coursework and interview preparation.',
    tech: ['Java', 'DSA', 'Problem Solving'],
    githubUrl: 'https://github.com/md-abidhussain/DSA_IN_JAVA',
    liveUrl: null,
    featured: false,
  },
  {
    id: 'lib-c-coursework',
    name: 'C Programming Fundamentals',
    category: 'College / Academic',
    devLabel: 'Independent Build',
    year: '2024',
    summary:
      'Core procedural programming exercises and coursework scripts written in C during early B.Tech CSE semesters.',
    tech: ['C', 'Coursework'],
    githubUrl: 'https://github.com/md-abidhussain/C',
    liveUrl: null,
    featured: false,
  },
]
