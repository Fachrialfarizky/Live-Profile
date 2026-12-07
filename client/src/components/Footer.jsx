export default function Footer({ brand }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {year} {brand}. Dibuat dengan React &amp; Node.js.</p>
        <a href="#hero" className="text-link">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
