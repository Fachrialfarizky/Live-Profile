export default function About({ about }) {
  return (
    <section id="about" className="section container">
      <h2 className="section-title">Tentang Saya</h2>
      <p className="about-bio">{about.bio}</p>

      <div className="skills-pills">
        {about.skills.map((skill) => (
          <span key={skill.name} className="skill-pill">
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
}
