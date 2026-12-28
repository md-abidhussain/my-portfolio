# Mohd Abid Hussain — Personal Portfolio

A production-ready personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Motion**, and **Lucide Icons**. Designed with a dark charcoal editorial aesthetic, warm white typography, electric cyan/muted blue accents, subtle 3D tilt & parallax, and a centralized data architecture so every section can be updated without modifying components.

## Tech Stack

- **Framework:** React 19 + Vite 7 (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** `motion` (with full `prefers-reduced-motion` support + manual Motion toggle)
- **Icons:** `lucide-react`
- **Typography:** `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`

## Project Structure

```text
public/
  favicon.svg
  resumes/
    Mohd_Abid_Hussain_AI_GenAI_Resume.pdf
    Mohd_Abid_Hussain_FullStack_SWE_Resume.pdf
src/
  assets/
    abid-portrait.jpg
    certificates/            # Drop verified certificate images here
  components/
    CertificateLightbox.jsx  # Fullscreen viewer with zoom & ESC support
    Navbar.jsx               # Glass floating nav, scroll progress, mobile menu
    ProjectModal.jsx         # Case-study modal with architecture workflow
    Reveal.jsx               # Scroll-triggered reveal wrapper
    SectionHeader.jsx        # Consistent editorial header
    TiltCard.jsx             # Subtle 3D tilt card with pointer spotlight
  data/
    profile.js               # Identity, bio, education, socials, resumes, services
    projects.js              # Selected Work (5) + Complete searchable Library
    experience.js            # Internships, Societies, Professional Experience
    skills.js                # Grouped capabilities with 3 honest proficiency tiers
    certificates.js          # Prioritized NxtWave + other certificates
    hackathons.js            # Competitive milestones vs Participation
  hooks/
    useActiveSection.js
    useLocalTime.js
    useReducedMotionPref.js
  sections/
    HeroSection.jsx
    AboutSection.jsx
    SelectedWorkSection.jsx
    ExperienceSection.jsx
    ProjectLibrarySection.jsx
    ExpertiseSection.jsx
    CredentialsSection.jsx
    ResumeSection.jsx
    ContactSection.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
```

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Maintaining Content (No Component Changes Required)

- **Personal info, socials, services & resume PDFs:** `src/data/profile.js`
  - To enable a real form backend (e.g., Formspree), set `contactFormEndpoint` in `src/data/profile.js`. When `null`, the contact form cleanly opens the visitor's email composer via `mailto:`.
- **Add or edit projects:** `src/data/projects.js`
  - Supports transparent labels: `Independent Build`, `Collaborative Project`, `Guided Internship Project`, `Workshop Project`, `No-Code Prototype`.
- **Add internships, societies, or full-time jobs:** `src/data/experience.js`
- **Update technical expertise tiers:** `src/data/skills.js`
- **Add certificate images & verification links:** Place scans inside `src/assets/certificates/`, import them in `src/data/certificates.js`, and set `image` (plus `verifyUrl` only if an official verification URL exists).
- **Add hackathon results:** `src/data/hackathons.js`

## Deployment

Live deployment: **https://mohd-abid-portfolio.vercel.app/**

- **Vercel:** Import this repository → Framework preset `Vite` → Build command `npm run build` → Output directory `dist`.
- **Netlify:** Build command `npm run build` → Publish directory `dist`.

## Verification Notes

- Only verified GitHub repos (`github.com/md-abidhussain`), live apps, and facts from the supplied resumes are included.
- Pending items (exact LeetCode/Codeforces/NxtWave profile URLs, certificate image scans, No-Code prototype links, college society roles) are intentionally kept as clean editable slots rather than fabricated data.
