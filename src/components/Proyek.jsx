import { proyek } from "../data.js";
import portrait from "../assets/photos/portrait5.png";

export default function Proyek() {
  const left = proyek.slice(0, 7);
  const right = proyek.slice(7);
  return (
    <section className="slide" id="proyek">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title">PROJECT SAYA<br /><span className="red">SELAMA PKL</span></h2>
        </div>

        <div className="project-layout">
          <div className="project-columns">
            <div className="project-col">
              {left.map((p) => (
                <div className="project-item" key={p.judul}>
                  <span className="project-title">{p.judul}</span>
                </div>
              ))}
            </div>
            <div className="project-col">
              {right.map((p) => (
                <div className="project-item" key={p.judul}>
                  <span className="project-title">{p.judul}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="project-photo">
            <div className="project-photo-frame red-block">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
