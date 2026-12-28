// NxtWave CCBP 4.0 Academy
import nxtwaveXpmImg from '../assets/certificates/nxtwave-xpm-4-0.jpg'
import nxtwaveDbImg from '../assets/certificates/nxtwave-databases.jpg'
import nxtwaveResponsiveImg from '../assets/certificates/nxtwave-responsive-website.jpg'
import nxtwaveStaticImg from '../assets/certificates/nxtwave-static-website.jpg'

// Achievements / Internships / Industry Certifications
import oracleOciImg from '../assets/certificates/oracle-oci-ai-2025.jpg'
import codingBlocksImg from '../assets/certificates/coding-blocks-ai-intern-2026.jpg'
import edunetAzureImg from '../assets/certificates/edunet-microsoft-ai-azure-2025.jpg'

// Workshops & Training
import sololearnJavaImg from '../assets/certificates/sololearn-java-2026.jpg'
import be10xImg from '../assets/certificates/be10x-ai-tools-2025.jpg'
import gdgStudyJamsImg from '../assets/certificates/gdg-genai-study-jams-2024.jpg'
import iitbHtmlImg from '../assets/certificates/iitb-spoken-tutorial-html-2024.jpg'
import cccWebDevImg from '../assets/certificates/ccc-web-dev-workshop-2024.jpg'
import cccWeb3Img from '../assets/certificates/ccc-shardeum-web3-2024.jpg'
import tezosProfileImg from '../assets/certificates/tezos-profile-building-2024.jpg'

// Hackathons
import buildBeaconImg from '../assets/certificates/ieee-buildbeacon-2026.jpg'
import hackFestImg from '../assets/certificates/gdg-hackfest-2025.jpg'
import hackJmi2025Img from '../assets/certificates/hackjmi-2025.jpg'
import hackJmi2024Img from '../assets/certificates/hackjmi-2024.jpg'

// Participation / Community / Memberships
import techTalkImg from '../assets/certificates/0x0pirates-techtalk-2025.jpg'
import gdgTeamImg from '../assets/certificates/gdg-jh-team-2024-25.jpg'
import gdscCoreImg from '../assets/certificates/gdsc-jh-core-2023-24.jpg'
import paradoxMlImg from '../assets/certificates/paradox-ml-challenge-2024.jpg'
import technozovaVolImg from '../assets/certificates/technozova-volunteer-2024.jpg'
import icidssdCoordImg from '../assets/certificates/icidssd-coordinator-2024.jpg'
import ieeeMemberImg from '../assets/certificates/ieee-membership-2024.jpg'
import ieeeWieImg from '../assets/certificates/ieee-wie-membership-2024.jpg'
import irsdVolImg from '../assets/certificates/irsd-volunteer-2024.jpg'

/**
 * CENTRALIZED CERTIFICATE & ACHIEVEMENT GALLERY DATA
 * Add new certificates by importing the image (and optional PDF) above and appending an object below.
 *
 * Fields supported:
 *   id, title, organization, category ('nxtwave' | 'workshops' | 'hackathons' | 'participation' | 'achievements'),
 *   year, date (optional), image (import or null), pdfUrl (optional), verifyUrl (optional), description (optional)
 *
 * Rules:
 * - Only include real, verified documents supplied by Mohd Abid Hussain.
 * - Never invent verification URLs. Leave `verifyUrl: null` if none exists.
 */

export const CERTIFICATE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'nxtwave', label: 'NxtWave' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'participation', label: 'Participation' },
]

export const certificates = [
  // ── 1. NxtWave ──────────────────────────────────────────────────────────────
  {
    id: 'nxtwave-xpm-4-0',
    category: 'nxtwave',
    title: 'XPM 4.0 Fundamentals',
    organization: 'NxtWave CCBP 4.0 Academy',
    year: '2026',
    date: 'Mar 03, 2026',
    image: nxtwaveXpmImg,
    pdfUrl: null,
    verifyUrl: 'https://certificates.ccbp.in/academy/xpm-4-0-fundamentals?id=MTVKBSZQAA',
    description: 'Exponential Performance Mindset — Creating Personal Identity, Integrity, Setting Goals & Priorities.',
  },
  {
    id: 'nxtwave-databases',
    category: 'nxtwave',
    title: 'Introduction to Databases (SQL)',
    organization: 'NxtWave CCBP 4.0 Academy',
    year: '2025',
    date: 'Sep 28, 2025',
    image: nxtwaveDbImg,
    pdfUrl: null,
    verifyUrl: 'https://certificates.ccbp.in/academy/introduction-to-databases?id=PYCHLKPROK',
    description: 'Relational database fundamentals and SQL querying.',
  },
  {
    id: 'nxtwave-responsive-website',
    category: 'nxtwave',
    title: 'Build Your Own Responsive Website',
    organization: 'NxtWave CCBP 4.0 Academy',
    year: '2025',
    date: 'Jan 29, 2025',
    image: nxtwaveResponsiveImg,
    pdfUrl: null,
    verifyUrl: 'https://certificates.ccbp.in/academy/build-your-own-responsive-website?id=ZMHTPOJHGP',
    description: 'Technologies covered: Bootstrap and Flexbox.',
  },
  {
    id: 'nxtwave-static-website',
    category: 'nxtwave',
    title: 'Build Your Own Static Website',
    organization: 'NxtWave CCBP 4.0 Academy',
    year: '2025',
    date: 'Jan 20, 2025',
    image: nxtwaveStaticImg,
    pdfUrl: null,
    verifyUrl: 'https://certificates.ccbp.in/academy/static-website?id=FSQNIWPYST',
    description: 'Core frontend foundations with HTML, CSS, and Bootstrap.',
  },
  {
    id: 'nxtwave-ccbp-slot',
    category: 'nxtwave',
    title: 'CCBP 4.0 Academy — Additional Course Certificates',
    organization: 'NxtWave CCBP 4.0 Academy',
    year: 'Ongoing',
    date: null,
    image: null,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Reserved slot for upcoming CCBP 4.0 course certificates as they are completed and uploaded.',
    placeholder: true,
  },

  // ── 2. Achievements (Certifications & Internship Completions) ───────────────
  {
    id: 'oracle-oci-ai-2025',
    category: 'achievements',
    title: 'OCI 2025 Certified AI Foundations Associate',
    organization: 'Oracle University',
    year: '2025',
    date: 'Oct 27, 2025',
    image: oracleOciImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Oracle Certified Foundations Associate — valid until Oct 27, 2027 (ID: 102994189OCI25AICFA).',
  },
  {
    id: 'coding-blocks-ai-intern',
    category: 'achievements',
    title: 'AI Engineer Internship Certificate',
    organization: 'Coding Blocks School of Technology',
    year: '2026',
    date: 'Jun 01 – Jul 14, 2026',
    image: codingBlocksImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Internship as an AI Engineer working on Generative AI and ML prototypes.',
  },
  {
    id: 'edunet-ai-azure-intern',
    category: 'achievements',
    title: 'AI Azure Internship Certificate',
    organization: 'Edunet Foundation × Microsoft × AICTE',
    year: '2025',
    date: 'Jun 11 – Jul 15, 2025',
    image: edunetAzureImg,
    pdfUrl: null,
    verifyUrl: null,
    description: '4-week AI Azure internship implemented by Edunet Foundation in collaboration with Microsoft & AICTE.',
  },

  // ── 3. Workshops ────────────────────────────────────────────────────────────
  {
    id: 'sololearn-java-2026',
    category: 'workshops',
    title: 'Introduction to Java',
    organization: 'Sololearn',
    year: '2026',
    date: 'Apr 13, 2026',
    image: sololearnJavaImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Course certificate demonstrating theoretical and practical understanding of Java (ID: CC-GB0TJR26).',
  },
  {
    id: 'be10x-ai-tools-2025',
    category: 'workshops',
    title: 'AI Tools & ChatGPT Workshop',
    organization: 'be10x',
    year: '2025',
    date: 'Feb 09, 2025',
    image: be10xImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Practical AI productivity, data analysis, and coding assistance workshop.',
  },
  {
    id: 'gdg-genai-study-jams-2024',
    category: 'workshops',
    title: 'Gen AI Study Jams',
    organization: 'GDG on Campus · Jamia Hamdard',
    year: '2024',
    date: 'Oct – Nov 2024',
    image: gdgStudyJamsImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Completed the Generative AI Study Jams cohort conducted by GDG on Campus Jamia Hamdard.',
  },
  {
    id: 'iitb-html-2024',
    category: 'workshops',
    title: 'HTML Training (Score: 80.00%)',
    organization: 'Spoken Tutorial, IIT Bombay',
    year: '2024',
    date: 'Jul 05, 2024',
    image: iitbHtmlImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Completed proctored online HTML exam at Jamia Hamdard (1 Credit, ID: 3738042QMB).',
  },
  {
    id: 'ccc-web-dev-2024',
    category: 'workshops',
    title: 'Web Development Workshop',
    organization: 'Copy Code Community · Jamia Hamdard',
    year: '2024',
    date: 'Apr 25, 2024',
    image: cccWebDevImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Hands-on web development workshop held at Jamia Hamdard (ID: 1714063018451).',
  },
  {
    id: 'ccc-web3-2024',
    category: 'workshops',
    title: 'Shardeum Web3 & Crypto Workshop',
    organization: 'Copy Code Community · Jamia Hamdard',
    year: '2024',
    date: 'Mar 06, 2024',
    image: cccWeb3Img,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Introductory Web3 and blockchain workshop held at Jamia Hamdard (ID: 1709717110577).',
  },
  {
    id: 'tezos-profile-building-2024',
    category: 'workshops',
    title: 'Profile Building Workshop',
    organization: 'Tezos Jamia Hamdard × Placement Cell',
    year: '2024',
    date: 'Mar 05, 2024',
    image: tezosProfileImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Appreciation in collaboration with Placement Cell, SEST & IAPC, Jamia Hamdard.',
  },

  // ── 4. Hackathons ───────────────────────────────────────────────────────────
  {
    id: 'ieee-buildbeacon-2026',
    category: 'hackathons',
    title: 'BuildBeacon — Technozova 6.0 (Team Axis)',
    organization: 'IEEE Jamia Hamdard Student Branch',
    year: '2026',
    date: 'Jan 20 – 21, 2026',
    image: buildBeaconImg,
    pdfUrl: null,
    verifyUrl: null,
    description: '24-hour hybrid hackathon participation as part of Technozova 6.0.',
  },
  {
    id: 'gdg-hackfest-2025',
    category: 'hackathons',
    title: 'HackFest 2025',
    organization: 'GDG Cloud New Delhi × Agora',
    year: '2025',
    date: 'Nov 14 – 15, 2025',
    image: hackFestImg,
    pdfUrl: null,
    verifyUrl: null,
    description: '24-hour global online hackathon participation.',
  },
  {
    id: 'hackjmi-2025',
    category: 'hackathons',
    title: 'HackJMI 2025',
    organization: 'IEEE Jamia Millia Islamia',
    year: '2025',
    date: 'Feb 07 – 08, 2025',
    image: hackJmi2025Img,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Participation in HackJMI 2025.',
  },
  {
    id: 'hackjmi-2024',
    category: 'hackathons',
    title: 'HackJMI 2024',
    organization: 'IEEE Jamia Millia Islamia',
    year: '2024',
    date: 'Feb 24 – 25, 2024',
    image: hackJmi2024Img,
    pdfUrl: null,
    verifyUrl: 'https://verification.givemycertificate.com/v/d21438b6-c13f-4a6c-96eb-dde348d3f1bc',
    description: 'Certificate of Participation in HackJMI 2024.',
  },

  // ── 5. Participation & Community ────────────────────────────────────────────
  {
    id: '0x0pirates-techtalk-2025',
    category: 'participation',
    title: 'Tech Talk: Cybersecurity, Data Science & AI',
    organization: '0x0 Pirates · Jamia Hamdard Chapter',
    year: '2025',
    date: 'Jul 19, 2025',
    image: techTalkImg,
    pdfUrl: null,
    verifyUrl: 'https://verification.givemycertificate.com/v/16c57910-eee7-4dc6-9eb7-51a3eb783dd2',
    description: 'Active participation in the Cybersecurity, Data Science & AI tech talk.',
  },
  {
    id: 'gdg-jh-team-2024-25',
    category: 'participation',
    title: 'GDG on Campus Team Member (2024–2025)',
    organization: 'Google Developer Groups · Jamia Hamdard',
    year: '2025',
    date: '2024 – 2025',
    image: gdgTeamImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Completion for serving as a GDG on Campus Jamia Hamdard team member.',
  },
  {
    id: 'paradox-ml-2024',
    category: 'participation',
    title: 'Paradox ML Challenge',
    organization: 'Faculty of Engineering, JMI (Unstop)',
    year: '2024',
    date: null,
    image: paradoxMlImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Participation in the Paradox ML Challenge.',
  },
  {
    id: 'technozova-volunteer-2024',
    category: 'participation',
    title: 'Student Volunteer — Technozova ’24',
    organization: 'IEEE Jamia Hamdard Student Branch',
    year: '2024',
    date: 'Nov 07, 2024',
    image: technozovaVolImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Appreciation for active volunteering at Technozova ’24.',
  },
  {
    id: 'gdsc-jh-core-2023-24',
    category: 'participation',
    title: 'GDSC Core Team Member (2023–2024)',
    organization: 'Google Developer Student Clubs · JH',
    year: '2024',
    date: '2023 – 2024',
    image: gdscCoreImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Certificate of Completion for serving as a GDSC Jamia Hamdard core team member.',
  },
  {
    id: 'irsd-volunteer-2024',
    category: 'participation',
    title: 'Student Volunteer — 13th IRSD Conference',
    organization: 'I2OR India × Green ThinkerZ × Jamia Hamdard',
    year: '2024',
    date: 'May 30, 2024',
    image: irsdVolImg,
    pdfUrl: null,
    verifyUrl: null,
    description:
      'Certificate of Honour and Appreciation for outstanding contribution as Student Volunteer during the 13th International Conference on Interdisciplinary Research for Sustainable Development (Ref: IRSD2024/OCM-17).',
  },
  {
    id: 'icidssd-coordinator-2024',
    category: 'participation',
    title: 'Student Coordinator — ICIDSSD ’24',
    organization: 'Springer / Dept. of CSE, Jamia Hamdard',
    year: '2024',
    date: 'Apr 23 – 24, 2024',
    image: icidssdCoordImg,
    pdfUrl: null,
    verifyUrl: null,
    description: '4th International Conference on ICT for Digital, Smart and Sustainable Development.',
  },
  {
    id: 'ieee-membership-2024',
    category: 'participation',
    title: 'IEEE Student Membership (2024)',
    organization: 'IEEE',
    year: '2024',
    date: '2024',
    image: ieeeMemberImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Student member in good standing through December 2024.',
  },
  {
    id: 'ieee-wie-membership-2024',
    category: 'participation',
    title: 'IEEE Women in Engineering Membership (2024)',
    organization: 'IEEE Women in Engineering',
    year: '2024',
    date: '2024',
    image: ieeeWieImg,
    pdfUrl: null,
    verifyUrl: null,
    description: 'Student member in good standing with IEEE Women in Engineering.',
  },
]
