import { ArrowDownRight, ArrowRight, Mail } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      {/* Subtle architectural & atmospheric decorative layers */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__orb hero__orb--primary" />
        <div className="hero__orb hero__orb--secondary" />
        <div className="hero__grid" />
        <div className="hero__ring hero__ring--outer" />
        <div className="hero__ring hero__ring--inner" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow-pill">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>{HERO_DATA.eyebrow}</span>
          </div>

          <h1 className="hero__headline">{HERO_DATA.headline}</h1>

          <div className="hero__identity">
            <p className="hero__name">{HERO_DATA.name}</p>
            <p className="hero__subtitle">{HERO_DATA.subtitle}</p>
          </div>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection(HERO_DATA.primaryCta.targetId)}
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => scrollToSection(HERO_DATA.secondaryCta.targetId)}
            >
              <Mail size={17} />
              <span>{HERO_DATA.secondaryCta.label}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          className="hero__scroll-hint"
          onClick={() => scrollToSection('about')}
          aria-label="Gulir ke bagian About Me"
        >
          <span>Gulir ke bawah</span>
          <ArrowDownRight size={16} />
        </button>
      </div>
    </section>
  );
}
