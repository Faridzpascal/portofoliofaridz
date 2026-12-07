import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import PortfolioGallerySection from './components/PortfolioGallerySection';
import Footer from './components/Footer';
import { ACADEMIC_PORTFOLIO, NON_ACADEMIC_PORTFOLIO } from './data/portfolioData';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <PortfolioGallerySection data={ACADEMIC_PORTFOLIO} />
        <PortfolioGallerySection data={NON_ACADEMIC_PORTFOLIO} altBackground />
      </main>
      <Footer />
    </>
  );
}
