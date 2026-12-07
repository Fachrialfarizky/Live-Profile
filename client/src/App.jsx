import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Timeline from "./components/Timeline.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Blog from "./components/Blog.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data dari server.");
        return res.json();
      })
      .then((data) => setProfile(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="loading-screen">
        <p>{error} Pastikan server Node.js sudah berjalan.</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="loading-screen">
        <p>Memuat portofolio...</p>
      </div>
    );
  }

  return (
    <>
      <Header
        brand={profile.brand}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main>
        <Hero hero={profile.hero} />
        <Stats stats={profile.stats} />
        <About about={profile.about} />
        <Services services={profile.services} />
        <Timeline experience={profile.experience} education={profile.education} />
        <Portfolio projects={profile.projects} />
        <Testimonials testimonials={profile.testimonials} />
        <Blog posts={profile.blog} />
        <Contact contact={profile.contact} />
      </main>
      <Footer brand={profile.brand} />
    </>
  );
}
