import { pengalaman } from "../data.js";
import portrait from "../assets/photos/portrait5.png";

export default function Pengalaman() {
  const sekolah = pengalaman.find((p) => p.posisi === "Mahasiswa SMK") || pengalaman[2];
  const ekstra = pengalaman.find((p) => p.posisi === "Anggota Paskibra") || pengalaman[1];

  return (
    <section className="slide" id="pengalaman">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title"><span className="red">PENGALAMAN</span><br />HIDUP</h2>
        </div>

        <div className="exp-layout">
          <div className="exp-photo">
            <div className="exp-photo-frame">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
          </div>

          <div className="exp-content">
            <div className="exp-block">
              <h3>Pengalaman Sekolah</h3>
              <p>{sekolah?.deskripsi}</p>
            </div>
            <div className="exp-block">
              <h3>Pengalaman Ekstrakurikuler</h3>
              <p><strong style={{ color: "#fff" }}>Paskibra SMK Negeri 1 Boyolangu</strong></p>
              <p className="exp-note">{ekstra?.deskripsi}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
