import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import ProjectDetailModal from './ProjectDetailModal';
import './LearningPracticeProjects.css';

export default function LearningPracticeProjects({ data }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!data || !data.items?.length) return null;

  const selectedProject =
    selectedIndex !== null ? data.items[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + data.items.length) % data.items.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % data.items.length
    );
  };

  return (
    <div
      id={data.id}
      className="container learning-practice"
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="learning-practice__divider" aria-hidden="true" />

      <div className="learning-practice__header">
        <span className="section-eyebrow">{data.eyebrow}</span>
        <h3 id={`${data.id}-heading`} className="learning-practice__title">
          {data.heading}
        </h3>
        <p className="section-subtitle">{data.subtitle}</p>
      </div>

      <div className="learning-practice__grid">
        {data.items.map((item, idx) => (
          <article key={item.id} className="practice-card">
            <button
              type="button"
              className="practice-card__thumb-btn"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Lihat detail project ${item.title}`}
            >
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="practice-card__backdrop"
                loading="lazy"
              />
              <img
                src={item.image}
                alt={item.title}
                className="practice-card__image"
                loading="lazy"
              />
              <span className="practice-card__scrim" aria-hidden="true" />
              <span className="practice-card__zoom" aria-hidden="true">
                <Maximize2 size={14} />
                <span>Lihat Detail</span>
              </span>
            </button>

            <div className="practice-card__body">
              <div className="practice-card__software">
                {item.software.map((sw) => (
                  <span key={sw.name} className="practice-card__sw-pill">
                    <img
                      src={sw.icon}
                      alt=""
                      aria-hidden="true"
                      className="practice-card__sw-icon"
                      loading="lazy"
                    />
                    <span>{sw.name}</span>
                  </span>
                ))}
              </div>

              <h4 className="practice-card__title">{item.title}</h4>
              <p className="practice-card__desc">{item.shortDescription}</p>
            </div>
          </article>
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        currentIndex={selectedIndex ?? 0}
        totalCount={data.items.length}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
