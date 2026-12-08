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
      const targetEmail = contact.email || "fachri.alfarizky0704@gmail.com";
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("message", form.message);
      formData.append("_subject", `Pesan Portofolio dari ${form.name}`);
      formData.append("_template", "table");

      const res = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });
      const data = await res.json();
      if (!res.ok || data.success === "false") {
        throw new Error(data.message || "Gagal mengirim pesan.");
      }
      setStatus(`Terima kasih ${form.name}, pesanmu berhasil diteruskan ke email!`);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      const targetEmail = contact.email || "fachri.alfarizky0704@gmail.com";
      const subject = encodeURIComponent(`Pesan Portofolio dari ${form.name}`);
      const body = encodeURIComponent(`Nama: ${form.name}\nEmail: ${form.email}\n\nPesan:\n${form.message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      setStatus("Layanan form terblokir oleh browser/jaringan. Membuka aplikasi email sebagai alternatif...");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section container">
      <h2 className="section-title">Kontak</h2>

      <div className="contact-grid">
        <div className="contact-info">
          <p>Tertarik berkolaborasi atau ingin bertanya? Hubungi saya lewat pesan atau tautan berikut:</p>
          <div className="social-links">
            <a href={`mailto:${contact.email}`} className="btn btn-outline">Email</a>
            <a href={contact.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={contact.linkedin} className="btn btn-outline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={contact.instagram} className="btn btn-outline" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama kamu"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email kamu"
            required
          />
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Tulis pesan..."
            required
          />
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? "Mengirim..." : "Kirim Pesan"}
          </button>
          {status && <p className="form-status" aria-live="polite">{status}</p>}
        </form>
      </div>
    </section>
  );
}
