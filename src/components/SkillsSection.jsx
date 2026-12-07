import { Camera, PenTool, Share2, Sparkles } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './SkillsSection.css';

const ICON_MAP = {
  PenTool,
  Camera,
  Share2,
  Sparkles,
};

export default function SkillsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        {/* Block 1: Personal Skills */}
        <div className="skills__block">
          <div className="section-header">
            <span className="section-eyebrow">{SKILLS_DATA.eyebrow}</span>
            <h2 id="skills-heading" className="section-title">
              {SKILLS_DATA.heading}
            </h2>
            <p className="section-subtitle">{SKILLS_DATA.subtitle}</p>
          </div>

          <div className="skills__grid">
            {SKILLS_DATA.items.map((skill, index) => {
              const IconComponent = ICON_MAP[skill.icon] || Sparkles;
              return (
                <article
                  key={skill.id}
                  className="skill-card"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <div className="skill-card__icon" aria-hidden="true">
                    <IconComponent size={24} strokeWidth={1.85} />
                  </div>
                  <h3 className="skill-card__title">{skill.name}</h3>
                  <p className="skill-card__desc">{skill.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="skills__divider" aria-hidden="true" />

        {/* Block 2: Software Skills */}
        <div className="skills__block" aria-labelledby="software-skills-heading">
          <div className="section-header tools__header">
            <span className="section-eyebrow">{SKILLS_DATA.toolsEyebrow}</span>
            <h3 id="software-skills-heading" className="tools__title">
              {SKILLS_DATA.toolsHeading}
            </h3>
            <p className="section-subtitle">{SKILLS_DATA.toolsSubtitle}</p>
          </div>

          <div className="tools__grid">
            {SKILLS_DATA.tools.map((tool) => (
              <article key={tool.id} className="tool-card">
                <div className="tool-card__logo-wrap">
                  <img
                    src={tool.icon}
                    alt={`Logo ${tool.name}`}
                    className="tool-card__logo"
                    loading="lazy"
                  />
                </div>
                <div className="tool-card__meta">
                  <h4 className="tool-card__name">{tool.name}</h4>
                  <p className="tool-card__role">{tool.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
