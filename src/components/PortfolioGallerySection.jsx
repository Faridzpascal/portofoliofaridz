import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import LearningPracticeProjects from './LearningPracticeProjects';
import './PortfolioGallerySection.css';

export default function PortfolioGallerySection({ data, altBackground = false }) {
  const { ref, isVisible } = useReveal();
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, dragged: false });

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.gallery-card');
    const step = card ? card.offsetWidth + 24 : Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      dragged: false,
    };
  };

  const handleMouseMove = (e) => {
    const el = trackRef.current;
    if (!el || !dragState.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 4) {
      dragState.current.dragged = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.isDown = false;
  };

  const isAthletic = data.variant === 'athletic';

  return (
    <section
      id={data.id}
      className={`section gallery-section ${altBackground ? 'section--alt' : ''} ${
        isAthletic ? 'gallery-section--athletic' : 'gallery-section--academic'
      }`}
      aria-labelledby={`${data.id}-heading`}
    >
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="gallery__header">
          <div className="gallery__header-copy">
            <span className="section-eyebrow">{data.eyebrow}</span>
            <h2 id={`${data.id}-heading`} className="section-title">
              {data.heading}
            </h2>
            <p className="section-subtitle">{data.subtitle}</p>
          </div>

          <div className="gallery__controls" aria-label={`${data.heading} gallery controls`}>
            <button
              type="button"
              className="gallery__arrow"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${data.heading} left`}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="gallery__arrow"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label={`Scroll ${data.heading} right`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="gallery__viewport">
        <div
          ref={trackRef}
          className="gallery__track"
          tabIndex={0}
          role="region"
          aria-label={`${data.heading} horizontal showcase`}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollByStep(1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByStep(-1);
            }
          }}
        >
          {data.items.map((item, idx) => (
            <article key={item.id} className="gallery-card">
              <div
                className={`gallery-card__media ${
                  item.imageFit === 'contain' ? 'gallery-card__media--contain' : ''
                }`}
              >
                {item.imageFit === 'contain' && (
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="gallery-card__backdrop"
                    loading="lazy"
                    draggable={false}
                  />
                )}
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  className="gallery-card__image"
                  loading="lazy"
                  draggable={false}
                />
                <div className="gallery-card__scrim" aria-hidden="true" />
                <span className="gallery-card__index" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="gallery-card__body">
                <span className="gallery-card__category">{item.category}</span>
                <h3 className="gallery-card__title">{item.title}</h3>
                <p className="gallery-card__desc">{item.description}</p>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gallery-card__link"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <span>{item.urlLabel || 'Kunjungi Website'}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container gallery__footer-bar">
        <div className="gallery__progress-track" aria-hidden="true">
          <div
            className="gallery__progress-fill"
            style={{ width: `${Math.max(20, scrollProgress * 100)}%` }}
          />
        </div>
        <span className="gallery__hint">Geser atau gunakan panah untuk menjelajah</span>
      </div>

      {data.learningSection && (
        <LearningPracticeProjects data={data.learningSection} />
      )}
    </section>
  );
}
