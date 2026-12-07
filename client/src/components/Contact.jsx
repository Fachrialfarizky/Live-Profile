import { useState } from "react";

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengirim pesan.");
      setStatus(data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section container">
      <div className="cta-banner">
        <div>
          <h2>Punya Proyek atau Ide Menarik?</h2>
          <p>Mari diskusikan bagaimana kita bisa mewujudkannya bersama.</p>
        </div>
        <a href={`mailto:${contact.email}`} className="btn btn-light">Email Langsung</a>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Hubungi Saya</h3>
          <p>Kamu juga bisa terhubung melalui tautan media sosial di bawah ini:</p>
          <div className="social-links">
            <a href={`mailto:${contact.email}`} className="btn btn-outline">Email</a>
            <a href={contact.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={contact.linkedin} className="btn btn-outline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={contact.instagram} className="btn btn-outline" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nama</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama lengkapmu"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Pesan</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Tulis pesanmu di sini..."
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? "Mengirim..." : "Kirim Pesan"}
          </button>
          {status && <p className="form-status" aria-live="polite">{status}</p>}
        </form>
      </div>
    </section>
  );
}
