import { useMemo, useState } from 'react';
import projects, { projectTags } from '../data/projects';
import ProjectCard from './ProjectCard';

function ProjectsGrid({ onOpenProject }) {
  const [activeTag, setActiveTag] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeTag === 'All') return projects;
    return projects.filter((project) => project.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <section id="projects" className="section reveal" aria-labelledby="projects-title">
      <h2 id="projects-title">Featured Projects</h2>
      <div className="filters" role="toolbar" aria-label="Project filters">
        {projectTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`filter-btn ${activeTag === tag ? 'active' : ''}`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsGrid;
