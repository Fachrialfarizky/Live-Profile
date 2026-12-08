export default function Portfolio({ projects }) {
  return (
    <section id="portfolio" className="section container">
      <h2 className="section-title">Portofolio</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <span className="project-cat">{project.categoryLabel}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            {/* <div className="project-links">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  Lihat Demo →
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
            </div> */}
          </article>
        ))}
      </div>
    </section>
  );
}
