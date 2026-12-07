export default function Stats({ stats }) {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {stats.map((item) => (
          <div key={item.label} className="stat-card">
            <strong className="stat-number">{item.number}</strong>
            <span className="stat-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
