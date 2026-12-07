export default function Blog({ posts }) {
  return (
    <section id="blog" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Tulisan</span>
          <h2 className="section-title">Artikel Terbaru</h2>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card">
              <span className="blog-meta">{post.meta}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <a href="#contact" className="text-link">Baca selengkapnya →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
