function TimelineColumn({ heading, items }) {
  return (
    <div className="timeline-col">
      <h3 className="timeline-heading">{heading}</h3>
      <div className="timeline-list">
        {items.map((item) => (
          <div key={`${item.date}-${item.title}`} className="timeline-item">
            <span className="timeline-date">{item.date}</span>
            <h4>{item.title}</h4>
            <p className="timeline-place">{item.place}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Timeline({ experience, education }) {
  return (
    <section id="experience" className="section container">
      <div className="section-header">
        <span className="section-tag">Perjalanan</span>
        <h2 className="section-title">Pengalaman &amp; Pendidikan</h2>
      </div>

      <div className="timeline-grid">
        <TimelineColumn heading="Pengalaman" items={experience} />
        <TimelineColumn heading="Pendidikan" items={education} />
      </div>
    </section>
  );
}
