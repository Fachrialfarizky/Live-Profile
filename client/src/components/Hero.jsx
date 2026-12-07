export default function Hero({ hero }) {
  return (
    <section id="hero" className="hero container">
      <div className="hero-content">
        <span className="hero-badge">{hero.badge}</span>
        <h1 className="hero-title">
          Halo, saya <span>{hero.name}</span>
        </h1>
        <p className="hero-role">{hero.role}</p>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-cta">
          <a href="#portfolio" className="btn btn-primary">Lihat Portofolio</a>
          <a href={hero.cvUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
            Unduh CV
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-frame">
          <div className="avatar-placeholder">Foto Profil</div>
        </div>
      </div>
    </section>
  );
}
