import { profil } from "../data.js";
import portrait from "../assets/photos/portrait2.png";

export default function Tentang() {
  return (
    <section className="slide" id="tentang">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title"><span className="red">TENTANG</span><br />SAYA</h2>
        </div>

        <div className="about-layout about-layout--reverse">
          <div className="about-content">
            <div className="about-bio">
              <p>
                Halo, Nama saya <strong>{profil.nama}</strong>. Lahir di Tulungagung, 9 Agustus 2008.
                Sekarang saya sedang sekolah di SMK NEGERI 1 BOYOLANGU dan sekarang sedang melakukan PKL
                "Praktek Kerja Lapangan" di PT. BITPRENEUR TECHNOLOGI yang bertempat di Kabupaten Kepanjen, Kota Malang.
              </p>
              <p>Hobi saya : lari, renang, bersepeda, badminton, voli, mendengarkan musik dan bernyanyi.</p>
              <p>
                Cita - cita saya : KOWAD, POLWAN, penyanyi, pembuat lagu, dll (karena saya memiliki plan A-Z untuk cita - cita saya)
              </p>
            </div>

            <div className="about-quote">
              <span className="mark">"</span>Setiap masalah pasti ada jalan keluarnya, Ikuti alurnya saja, Jika aku tidak punya jalan maka aku akan membuatnya sendiri,
              <br />Tetap semangat, ramah, ceria, dan selalu kuatkan mental<span className="mark">"</span>
            </div>

            <div className="about-meta">
              <div className="meta-item">
                <span className="meta-label">Lokasi</span>
                <span className="meta-value">{profil.lokasi}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">{profil.email}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status</span>
                <span className="meta-value">Siswa SMK &amp; PKL</span>
              </div>
            </div>
          </div>
          <div className="about-photo">
            <div className="about-photo-frame red-block">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
