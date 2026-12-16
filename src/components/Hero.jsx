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
        </div>

        <div className="cover-name" aria-hidden="true">
          <span>{/* spacer to match cover composition */}</span>
        </div>
      </div>
    </section>
  );
}
