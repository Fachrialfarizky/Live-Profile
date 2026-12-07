export default function Testimonials({ testimonials }) {
  return (
    <section id="testimonials" className="section container">
      <div className="section-header">
        <span className="section-tag">Testimoni</span>
        <h2 className="section-title">Kata Mereka</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <blockquote key={item.author} className="testimonial-card">
            <p className="quote-text">"{item.quote}"</p>
            <footer className="quote-author">
              <strong>{item.author}</strong>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
