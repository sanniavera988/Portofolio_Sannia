import { profil } from "../data.js";
import portrait from "../assets/photos/portrait6.png";

export default function ThankYou() {
  return (
    <section className="thankyou-slide" id="thankyou">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="thankyou-layout">
          <div className="thankyou-left">
            <div className="thanks-photo-frame">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
            <div className="thankyou-contacts">
              <a className="mini-contact" href={profil.instagram} target="_blank" rel="noreferrer">
                <span className="mini-label">Instagram:</span> @sannia_vera
              </a>
              <a className="mini-contact" href={profil.tiktok} target="_blank" rel="noreferrer">
                <span className="mini-label">Tik Tok:</span> @sanniavera
              </a>
              <a className="mini-contact" href={profil.github} target="_blank" rel="noreferrer">
                <span className="mini-label">Git Hub:</span> @sanniavera988
              </a>
              <a className="mini-contact" href={profil.discord} target="_blank" rel="noreferrer">
                <span className="mini-label">Discord:</span> @sanniavera988_49969
              </a>
              <a className="mini-contact" href={profil.waLink} target="_blank" rel="noreferrer">
                <span className="mini-label">No Telp:</span> {profil.waDisplay}
              </a>
            </div>
          </div>

          <div className="thankyou-right">
            <div className="thankyou-giant-wrap" aria-label="Thank You">
              <span className="thankyou-giant">THANK YOU</span>
              <span className="thankyou-giant outline" aria-hidden="true">THANK YOU</span>
            </div>
            <p className="thankyou-sub">See You Next Time</p>
          </div>
        </div>
      </div>
    </section>
  );
}
