function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <img src={project.image} alt={project.imageAlt} loading="lazy" />
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Project tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <button type="button" className="btn secondary" onClick={() => onOpen(project)}>
          View details
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
