import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ onSelectProject, onOpenAllProjects }) {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header Row */}
        <div className="projects-header-row">
          <div className="projects-title-block">
            <span className="tag-label">CLINICAL WISDOM</span>
            <h2 className="section-title-serif">Selected Ayurvedic case studies</h2>
          </div>

          <button
            type="button"
            className="btn-outline"
            onClick={onOpenAllProjects}
          >
            View All Case Studies
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
              aria-label={`View project details for ${project.title}`}
            >
              <div className="project-thumbnail-box">
                <img
                  src={project.image}
                  alt={`${project.title} showcase mockup`}
                  loading="lazy"
                />
              </div>

              <div className="project-card-meta">
                <h3 className="project-card-title">{project.title}</h3>
                <span className="project-card-category">{project.category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
