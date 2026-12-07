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

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data dari server.");
        return res.json();
      })
      .then((data) => setProfile(data))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!profile) return;

    const targets = document.querySelectorAll(
      "main > section, .service-card, .project-card, .testimonial-card, .blog-card, .stat-card"
    );

    targets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const targetSection = document.querySelector(hash);
      if (!targetSection) return;

      targetSection.classList.add("is-visible");
      targetSection.classList.remove("slide-target");
      void targetSection.offsetWidth;
      targetSection.classList.add("slide-target");
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [profile]);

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
      <Header brand={profile.brand} />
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
