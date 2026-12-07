import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Layers, X } from 'lucide-react';
import './ProjectDetailModal.css';

export default function ProjectDetailModal({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="project-modal__backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="project-modal__close"
          onClick={onClose}
          aria-label="Tutup detail project"
        >
          <X size={20} />
        </button>

        <div className="project-modal__grid">
          <div className="project-modal__media">
            <img
              src={project.image}
              alt=""
              aria-hidden="true"
              className="project-modal__backdrop-img"
            />
            <img
              src={project.image}
              alt={project.title}
              className="project-modal__image"
            />
          </div>

          <div className="project-modal__content">
            <span className="project-modal__eyebrow">
              Portfolio Non-Akademik • Learning &amp; Practice Projects
            </span>

            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>

            <p className="project-modal__desc">{project.detailDescription}</p>

            <div className="project-modal__group">
              <span className="project-modal__label">Software yang Digunakan</span>
              <div className="project-modal__software-list">
                {project.software.map((item) => (
                  <span key={item.name} className="project-modal__software-pill">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="project-modal__software-icon"
                    />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {project.techniques && project.techniques.length > 0 && (
              <div className="project-modal__group">
                <span className="project-modal__label">Fokus Eksplorasi</span>
                <div className="project-modal__tags">
                  {project.techniques.map((tag) => (
                    <span key={tag} className="project-modal__tag">
                      <Layers size={13} />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="project-modal__nav">
              <span className="project-modal__counter">
                Karya {currentIndex + 1} dari {totalCount}
              </span>
              <div className="project-modal__nav-buttons">
                <button
                  type="button"
                  className="project-modal__nav-btn"
                  onClick={onPrev}
                  aria-label="Karya sebelumnya"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="project-modal__nav-btn"
                  onClick={onNext}
                  aria-label="Karya berikutnya"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
