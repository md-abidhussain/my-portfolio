/**
 * CENTRALIZED CERTIFICATIONS DATA
 * Prioritizes NxtWave first, followed by Technical, AI & Cloud, Workshop, and Participation.
 *
 * Rules:
 * - Only set `verifyUrl` when an authentic verification URL exists.
 * - Add real certificate images to src/assets/certificates/, import them here, and assign `image`.
 * - Entries with `image: null` render cleanly as "Preview Pending Image Upload" without faking verification.
 */

export const CERTIFICATE_CATEGORIES = [
  { id: 'nxtwave', label: 'NxtWave Certifications' },
  { id: 'technical', label: 'Technical Certifications' },
  { id: 'ai-cloud', label: 'AI & Cloud Certifications' },
  { id: 'workshop', label: 'Workshop Certificates' },
  { id: 'participation', label: 'Participation Certificates' },
]

export const certificates = [
  // A. NxtWave Certifications (Prioritized)
  {
    id: 'nxtwave-ccbp',
    category: 'nxtwave',
    title: 'CCBP 4.0 Full Stack Development Program (Coursework)',
    issuer: 'NxtWave CCBP 4.0 Academy',
    date: 'Ongoing',
    image: null,
    verifyUrl: null,
    note: 'Drop your verified NxtWave module certificate images in src/assets/certificates/ and register them here.',
    status: 'Image pending upload',
  },
  {
    id: 'nxtwave-idea2impact',
    category: 'nxtwave',
    title: 'Idea2Impact Hackathon — Offline Finale, Hyderabad',
    issuer: 'NxtWave',
    date: 'Aug 2026',
    image: null,
    verifyUrl: null,
    note: 'Add the official Idea2Impact certificate image to enable fullscreen preview.',
    status: 'Image pending upload',
  },

  // B. Technical Certifications
  {
    id: 'coding-blocks-intern-cert',
    category: 'technical',
    title: 'AI Engineer Internship Certificate',
    issuer: 'Coding Blocks School of Technology',
    date: 'Jul 2026',
    image: null,
    verifyUrl: null,
    note: 'Listed on verified resume (Jun–Jul 2026 remote AI Engineer Internship). Upload image for lightbox preview.',
    status: 'Listed on resume · Image pending',
  },
  {
    id: 'edunet-intern-cert',
    category: 'technical',
    title: 'AI Intern Certificate',
    issuer: 'Edunet Foundation × Microsoft × AICTE',
    date: 'Jul 2025',
    image: null,
    verifyUrl: null,
    note: 'Listed on verified resume (Jun–Jul 2025 remote AI Internship). Upload image for lightbox preview.',
    status: 'Listed on resume · Image pending',
  },

  // C. AI & Cloud Certifications
  {
    id: 'oci-ai-foundations-2025',
    category: 'ai-cloud',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Oct 2025',
    image: null,
    verifyUrl: null,
    note: 'Listed on both supplied resumes (Oct 2025). Attach certificate image and Oracle badge verification URL when ready.',
    status: 'Listed on resume · Image pending',
  },

  // D. Workshop Certificates (Editable slots)
  {
    id: 'workshop-slot-1',
    category: 'workshop',
    title: 'Add Workshop Certificate',
    issuer: 'Organization / Instructor',
    date: null,
    image: null,
    verifyUrl: null,
    note: 'Duplicate this object in src/data/certificates.js for each verified workshop certificate.',
    status: 'Editable slot',
    placeholder: true,
  },

  // E. Participation Certificates
  {
    id: 'part-openai-nxtwave',
    category: 'participation',
    title: 'OpenAI Academy × NxtWave Buildathon India',
    issuer: 'OpenAI Academy × NxtWave',
    date: null,
    image: null,
    verifyUrl: null,
    note: 'Participation listed on verified resume. Upload image to view fullscreen.',
    status: 'Participation · Image pending',
  },
  {
    id: 'part-ieee-buildbeecon',
    category: 'participation',
    title: 'IEEE BuildBeecon Hackathon',
    issuer: 'IEEE',
    date: 'Jan 2026',
    image: null,
    verifyUrl: null,
    note: 'Participation listed on verified resume. Upload image to view fullscreen.',
    status: 'Participation · Image pending',
  },
  {
    id: 'part-gdg-hackfest',
    category: 'participation',
    title: 'HackFest by GDG New Delhi',
    issuer: 'GDG New Delhi',
    date: null,
    image: null,
    verifyUrl: null,
    note: 'Participation listed on verified resume. Upload image to view fullscreen.',
    status: 'Participation · Image pending',
  },
  {
    id: 'part-hackjmi',
    category: 'participation',
    title: 'HackJMI',
    issuer: 'Jamia Millia Islamia',
    date: '2024, 2025',
    image: null,
    verifyUrl: null,
    note: 'Participation listed on verified resume. Upload image to view fullscreen.',
    status: 'Participation · Image pending',
  },
]
