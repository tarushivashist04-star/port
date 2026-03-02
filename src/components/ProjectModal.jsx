import { useEffect, useRef } from 'react';

function ProjectModal({ isOpen, project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="icon-btn" onClick={onClose} ref={closeBtnRef} aria-label="Close modal">
          ✕
        </button>
        <h3 id="project-modal-title">{project.name}</h3>
        <p>{project.details}</p>
        <p>
          <strong>Role:</strong> {project.role}
        </p>
        <p>
          <strong>Tech stack:</strong> {project.techStack.join(', ')}
        </p>
        <div className="hero-actions">
          <a className="btn primary" href={project.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn secondary" href={project.demo} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
