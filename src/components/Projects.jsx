import { useState } from 'react';
import { projectFilters, projects } from '../data/portfolio.js';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" />
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech} className="badge">{tech}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.liveUrl ? (
            <a className="button primary small" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          ) : (
            <span className="button small disabled" aria-disabled="true" title="This project is not deployed yet">
              Live Demo — not deployed
            </span>
          )}
          <a className="button small" href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="filter-row" role="group" aria-label="Filter projects by technology">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-button${activeFilter === filter ? ' active' : ''}`}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <p className="project-count" aria-live="polite">
        Showing {visibleProjects.length} of {projects.length} projects
      </p>
      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
