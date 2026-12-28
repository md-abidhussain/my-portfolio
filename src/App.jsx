import { useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { CertificateLightbox } from './components/CertificateLightbox'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SelectedWorkSection } from './sections/SelectedWorkSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { ProjectLibrarySection } from './sections/ProjectLibrarySection'
import { ExpertiseSection } from './sections/ExpertiseSection'
import { CredentialsSection } from './sections/CredentialsSection'
import { ResumeSection } from './sections/ResumeSection'
import { ContactSection } from './sections/ContactSection'
import { Footer } from './sections/Footer'
import { useActiveSection } from './hooks/useActiveSection'
import { useReducedMotionPref } from './hooks/useReducedMotionPref'

export default function App() {
  const { reduced, manualReduce, toggleReduced } = useReducedMotionPref()
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCertificate, setActiveCertificate] = useState(null)

  const sectionIds = useMemo(
    () => ['about', 'work', 'experience', 'library', 'expertise', 'credentials', 'resume', 'contact'],
    []
  )
  const activeSection = useActiveSection(sectionIds)

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
      <div className="relative min-h-screen bg-[#060709] text-[#f4f1ea]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#f4f1ea] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#060709]"
        >
          Skip to main content
        </a>

        {/* Subtle editorial grain */}
        <div className="noise-overlay" aria-hidden="true" />

        <Navbar
          activeSection={activeSection}
          manualReduce={manualReduce}
          toggleReduced={toggleReduced}
        />

        <main id="main-content">
          <HeroSection reduced={reduced} />
          <AboutSection reduced={reduced} />
          <SelectedWorkSection onSelectProject={setSelectedProject} reduced={reduced} />
          <ExperienceSection onOpenCertificate={setActiveCertificate} />
          <ProjectLibrarySection />
          <ExpertiseSection />
          <CredentialsSection onOpenCertificate={setActiveCertificate} />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer reduced={reduced} />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CertificateLightbox
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      </div>
    </MotionConfig>
  )
}
