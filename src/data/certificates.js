import nxtwaveStaticImg from '../assets/certificates/nxtwave-static-website.jpg'
import nxtwaveDbImg from '../assets/certificates/nxtwave-databases.jpg'
import nxtwaveXpmImg from '../assets/certificates/nxtwave-xpm-4-0.jpg'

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
    id: 'nxtwave-xpm-4-0',
    category: 'nxtwave',
    title: 'XPM 4.0 Fundamentals — Exponential Performance Mindset',
    issuer: 'NxtWave CCBP 4.0 Academy',
    date: 'Mar 03, 2026',
    image: nxtwaveXpmImg,
    verifyUrl: 'https://certificates.ccbp.in/academy/xpm-4-0-fundamentals?id=MTVKBSZQAA',
    note: 'Skills covered: Creating Personal Identity, Integrity, Setting Goals & Priorities.',
    status: 'Verified Certificate',
  },
  {
    id: 'nxtwave-databases',
    category: 'nxtwave',
    title: 'Introduction to Databases (SQL)',
    issuer: 'NxtWave CCBP 4.0 Academy',
    date: 'Sep 28, 2025',
    image: nxtwaveDbImg,
    verifyUrl: 'https://certificates.ccbp.in/academy/introduction-to-databases?id=PYCHLKPROK',
    note: 'Verified completion certificate covering relational database fundamentals and SQL.',
    status: 'Verified Certificate',
  },
  {
    id: 'nxtwave-static-website',
    category: 'nxtwave',
    title: 'Build Your Own Static Website',
    issuer: 'NxtWave CCBP 4.0 Academy',
    date: 'Jan 20, 2025',
    image: nxtwaveStaticImg,
    verifyUrl: 'https://certificates.ccbp.in/academy/static-website?id=FSQNIWPYST',
    note: 'Verified completion certificate covering HTML, CSS, and Bootstrap.',
    status: 'Verified Certificate',
  },
  {
    id: 'nxtwave-responsive-website',
    category: 'nxtwave',
    title: 'Build Your Own Responsive Website',
    issuer: 'NxtWave CCBP 4.0 Academy',
    date: null,
    image: null,
    verifyUrl: 'https://certificates.ccbp.in/academy/build-your-own-responsive-website?id=ZMHTPOJHGP',
    note: 'Verification URL is live. Upload the PDF/image scan to display it directly in the card and lightbox.',
    status: 'Verified URL · Image pending',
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
