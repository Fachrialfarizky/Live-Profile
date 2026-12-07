export default function About({ about }) {
  return (
    <section id="about" className="section container">
      <div className="section-header">
        <span className="section-tag">Profil</span>
        <h2 className="section-title">Tentang Saya &amp; Keahlian</h2>
      </div>

      <div className="about-grid">
        <div className="about-info">
          <p>{about.bio}</p>
          <ul className="info-list">
            {about.details.map((item) => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.value}
              </li>
            ))}
          </ul>
        </div>

        <div className="skills-box">
          {about.skills.map((skill) => (
            <div key={skill.name} className="skill-item">
              <div className="skill-head">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ "--skill-width": `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
