import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Tentang from "./components/Tentang.jsx";
import Pendidikan from "./components/Pendidikan.jsx";
import Skills from "./components/Skills.jsx";
import Proyek from "./components/Proyek.jsx";
import Pengalaman from "./components/Pengalaman.jsx";
import Kontak from "./components/Kontak.jsx";
import ThankYou from "./components/ThankYou.jsx";
import Footer from "./components/Footer.jsx";

const ROUTES = ["beranda", "tentang", "pendidikan", "skills", "pengalaman", "proyek", "kontak", "thankyou"];

function parseHash() {
  const h = window.location.hash.replace(/^#\/?/, "").split("?")[0].toLowerCase();
  return ROUTES.includes(h) ? h : h === "" ? "beranda" : "notfound";
}

function NotFound() {
  return (
    <section className="slide">
      <div className="slide-inner" style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <h2 className="display-title"><span className="red">404</span><br />HALAMAN TIDAK DITEMUKAN</h2>
        <a href="#/beranda" className="btn-primary" style={{ marginTop: 24, display: "inline-flex" }}>Ke Beranda</a>
      </div>
    </section>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    document.title =
      route === "beranda"
        ? "Sannia - Portofolio"
        : `${route.charAt(0).toUpperCase() + route.slice(1)} - Sannia`;
    document.documentElement.setAttribute("data-route", route);
  }, [route]);

  const go = (r) => {
    if (window.location.hash !== `#/${r}`) window.location.hash = `#/${r}`;
    else setRoute(r);
  };

  return (
    <>
      <Navbar active={route} go={go} />
      <main key={route} className="page">
        {route === "beranda" && (
          <>
            <Hero />
            <Tentang />
            <Pendidikan />
            <Skills />
            <Pengalaman />
            <Proyek />
            <ThankYou />
          </>
        )}
        {route === "tentang" && <Tentang />}
        {route === "pendidikan" && <Pendidikan />}
        {route === "skills" && <Skills />}
        {route === "pengalaman" && <Pengalaman />}
        {route === "proyek" && <Proyek />}
        {route === "kontak" && <Kontak />}
        {route === "thankyou" && <ThankYou />}
        {route === "notfound" && <NotFound />}
      </main>
      <Footer go={go} />
    </>
  );
}
