import { Award, Briefcase, Clapperboard, Cpu } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './ExperienceSection.css';

const EXPERIENCE_ICONS = {
  'graphic-designer': Briefcase,
  'content-creator': Clapperboard,
  'computer-technician': Cpu,
  'karate-athlete': Award,
};

export default function ExperienceSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="experience"
      className="section section--alt"
      aria-labelledby="experience-heading"
    >
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">{EXPERIENCE_DATA.eyebrow}</span>
          <h2 id="experience-heading" className="section-title">
            {EXPERIENCE_DATA.heading}
          </h2>
          <p className="section-subtitle">{EXPERIENCE_DATA.subtitle}</p>
        </div>

        <ol className="timeline">
          {EXPERIENCE_DATA.items.map((item) => {
            const Icon = EXPERIENCE_ICONS[item.id] || Briefcase;
            return (
              <li key={item.id} className="timeline__item">
                <div className="timeline__marker" aria-hidden="true">
                  <span className="timeline__dot">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                </div>

                <article className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__period">{item.period}</span>
                    <span className="timeline__badge">{item.badge}</span>
                  </div>

                  <h3 className="timeline__role">{item.role}</h3>
                  <p className="timeline__org">{item.organization}</p>
                  <p className="timeline__desc">{item.description}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
