import Header from '@/components/header'
import HeroSection from '@/components/hero'
import AboutSection from '@/components/about'
import TechStackSection from '@/components/techstack'
import ExperienceSection from '@/components/exp'
import ProjectsSection from '@/components/projects'
import CertificationsSection from '@/components/cert'
import EducationSection from '@/components/education'
import ContactSection from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ExperienceSection />
      {/* <ProjectsSection /> */}
      <CertificationsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
      
    </main>
  )
}
