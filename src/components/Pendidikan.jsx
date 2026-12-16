import { tentang } from "../data.js";
import portrait from "../assets/photos/portrait3.png";

export default function Pendidikan() {
  return (
    <section className="slide" id="pendidikan">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title">
            <span className="red">PENDIDIKAN</span><br />SAYA
          </h2>
        </div>

        <div className="edu-layout">
          <div className="edu-photo">
            <div className="edu-photo-frame">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
          </div>
          <div className="edu-list">
            {tentang.pendidikan.map((p) => (
              <div className="edu-item" key={p.nama}>
                <div className="edu-year">{p.tahun}</div>
                <div className="edu-school">{p.nama}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
