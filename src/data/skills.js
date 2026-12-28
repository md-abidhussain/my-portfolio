/**
 * CENTRALIZED TECHNICAL EXPERTISE DATA
 * Uses three honest proficiency tiers — no fabricated percentage bars:
 *   - 'Core Knowledge'
 *   - 'Practical Project Experience'
 *   - 'Currently Learning'
 */

export const PROFICIENCY_LEVELS = [
  'Core Knowledge',
  'Practical Project Experience',
  'Currently Learning',
]

export const skillGroups = [
  {
    id: 'ai-genai',
    index: '01',
    title: 'AI & GenAI',
    description: 'Applied LLM systems, retrieval pipelines, and multimodal prototyping.',
    items: [
      { name: 'LLM Applications (Gemini, Groq)', level: 'Practical Project Experience' },
      { name: 'RAG & Semantic Retrieval (FAISS)', level: 'Practical Project Experience' },
      { name: 'Prompt Engineering', level: 'Practical Project Experience' },
      { name: 'AI Workflows & Multi-Agent Patterns', level: 'Practical Project Experience' },
      { name: 'Embeddings (Sentence-Transformers / MiniLM)', level: 'Practical Project Experience' },
      { name: 'Speech-to-Text (Whisper / faster-whisper)', level: 'Practical Project Experience' },
      { name: 'Machine Learning Fundamentals (scikit-learn)', level: 'Core Knowledge' },
      { name: 'LangChain', level: 'Currently Learning' },
      { name: 'Computer Vision (YOLOv8 ONNX integration)', level: 'Currently Learning' },
    ],
  },
  {
    id: 'web-dev',
    index: '02',
    title: 'Web Development',
    description: 'Responsive interfaces and full-stack JavaScript / Python services.',
    items: [
      { name: 'HTML5 & Semantic Markup', level: 'Core Knowledge' },
      { name: 'CSS3 (Flexbox, Grid, Responsive)', level: 'Core Knowledge' },
      { name: 'Bootstrap', level: 'Core Knowledge' },
      { name: 'JavaScript (ES6+)', level: 'Practical Project Experience' },
      { name: 'React & Vite', level: 'Practical Project Experience' },
      { name: 'Tailwind CSS', level: 'Practical Project Experience' },
      { name: 'Node.js & Express.js', level: 'Practical Project Experience' },
      { name: 'MongoDB', level: 'Practical Project Experience' },
      { name: 'SQLite & MySQL', level: 'Practical Project Experience' },
      { name: 'FastAPI & Python Backend', level: 'Currently Learning' },
    ],
  },
  {
    id: 'cs-languages',
    index: '03',
    title: 'Languages & CS Foundations',
    description: 'Academic rigor powering practical engineering decisions.',
    items: [
      { name: 'Python', level: 'Practical Project Experience' },
      { name: 'Java & DSA', level: 'Core Knowledge' },
      { name: 'SQL', level: 'Core Knowledge' },
      { name: 'OOP, DBMS & OS', level: 'Core Knowledge' },
      { name: 'Computer Networks', level: 'Core Knowledge' },
      { name: 'REST APIs, JWT & RBAC', level: 'Practical Project Experience' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools & Platforms',
    description: 'Daily workflow for shipping, versioning, testing, and designing.',
    items: [
      { name: 'Git & GitHub', level: 'Core Knowledge' },
      { name: 'VS Code', level: 'Core Knowledge' },
      { name: 'Streamlit & Render & Vercel', level: 'Practical Project Experience' },
      { name: 'Google Colab', level: 'Practical Project Experience' },
      { name: 'Figma', level: 'Core Knowledge' },
      { name: 'Docker & GitHub Actions', level: 'Currently Learning' },
    ],
  },
  {
    id: 'additional',
    index: '05',
    title: 'Additional Capabilities',
    description: 'Cross-disciplinary strengths connecting product, automation, and visuals.',
    items: [
      { name: 'Workflow Automation (n8n, Make, Automation Anywhere, Botpress)', level: 'Practical Project Experience' },
      { name: 'Prompt Engineering', level: 'Practical Project Experience' },
      { name: 'UI/UX Design', level: 'Core Knowledge' },
      { name: 'Graphic Designing', level: 'Core Knowledge' },
      { name: 'No-Code Development (Lovable, Wegic)', level: 'Practical Project Experience' },
    ],
  },
]
