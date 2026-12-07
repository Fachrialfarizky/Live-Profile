import { useState } from "react";

const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "web", label: "Web" },
  { key: "design", label: "Desain" },
  { key: "app", label: "Aplikasi" }
];

export default function Portfolio({ projects }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="portfolio" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Karya</span>
          <h2 className="section-title">Portofolio Pilihan</h2>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter kategori portofolio">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? "active" : ""}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-thumb">Preview Proyek</div>
              <div className="project-body">
                <span className="project-cat">{project.categoryLabel}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      Live Demo →
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
