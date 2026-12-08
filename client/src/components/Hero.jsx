export default function Hero({ hero }) {
  return (
    <section id="hero" className="hero container">
      <div className="hero-content">
        <p className="hero-role">{hero.role}</p>
        <h1 className="hero-title">
          Halo, saya <span>{hero.name}</span>
        </h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-cta">
          <a href="#portfolio" className="btn btn-primary">Lihat Karya</a>
          <a href="#contact" className="btn btn-outline">Hubungi Saya</a>
        </div>
      </div>

      <div className="hero-visual">
        <img src="/foto.jpg" alt="Foto Profil Fachri Alfarizky" className="avatar-img" />
      </div>
    </section>
  );
}
