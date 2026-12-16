import portrait from "../assets/photos/portrait.png";

export default function Hero() {
  return (
    <section className="hero-slide" id="beranda">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="hero-giant" aria-label="Portfolio">
          <div className="hero-giant-wrap">
            <span className="line">PORTFOLIO</span>
            <span className="line outline" aria-hidden="true">PORTFOLIO</span>
          </div>
        </div>

        <div className="hero-stage hero-stage--cover">
          <div className="hero-photo-wrap">
            <img src={portrait} alt="Foto Sannia Putri Savera" />
          </div>
          
          <div className="hero-copy">
            <p className="role">Frontend Developer &amp; UI/UX Designer</p>
            <h1 className="name">Sannia Putri Savera</h1>
            <p className="tagline">
              Saya membuat website cepat, bersih, dan mudah dihubungi dengan React. 
              Setiap masalah pasti ada jalan keluarnya, ikuti alurnya saja.
            </p>
            <div className="hero-actions">
              <a href="#/proyek" className="btn-primary">Lihat Proyek</a>
              <a href="#/kontak" className="btn-outline">Hubungi Saya</a>
            </div>
          </div>
        </div>

        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <span className="line" />
        </div>
      </div>
    </section>
  );
}
