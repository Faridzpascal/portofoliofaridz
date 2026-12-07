import { ABOUT_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './AboutSection.css';

export default function AboutSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div
        ref={ref}
        className={`container about__grid reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="about__media">
          <div className="about__glow" aria-hidden="true" />
          <div className="about__frame">
            <img
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              className="about__photo"
              loading="lazy"
            />
            <div className="about__frame-overlay" aria-hidden="true" />
            <div className="about__badge">
              <span className="about__badge-dot" aria-hidden="true" />
              <span>{ABOUT_DATA.roleBadge}</span>
            </div>
          </div>
        </div>

        <div className="about__content">
          <span className="section-eyebrow">{ABOUT_DATA.eyebrow}</span>
          <h2 id="about-heading" className="section-title">
            {ABOUT_DATA.heading}
          </h2>
          <p className="about__fullname">{ABOUT_DATA.fullName}</p>

          <div className="about__bio">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__highlights">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.label} className="about__highlight-item">
                <dt className="about__highlight-label">{item.label}</dt>
                <dd className="about__highlight-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
