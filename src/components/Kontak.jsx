import { profil } from "../data.js";
import portrait from "../assets/photos/portrait6.png";
import { MailIcon, ChatIcon, GithubIcon, InstagramIcon, TiktokIcon, DiscordIcon, MapPinIcon } from "./icons.jsx";

const items = [
  { label: "Instagram", value: "@sannia_vera", href: profil.instagram, Icon: InstagramIcon },
  { label: "Tik Tok", value: "@sanniavera", href: profil.tiktok, Icon: TiktokIcon },
  { label: "Git Hub", value: "@sanniavera988", href: profil.github, Icon: GithubIcon },
  { label: "Discord", value: "@sanniavera988_49969", href: profil.discord, Icon: DiscordIcon },
  { label: "No Telp", value: profil.waDisplay, href: profil.waLink, Icon: ChatIcon },
  { label: "Email", value: profil.email, href: "mailto:" + profil.email, Icon: MailIcon },
  { label: "Lokasi", value: profil.lokasi, href: null, Icon: MapPinIcon },
];

export default function Kontak() {
  return (
    <section className="slide" id="kontak">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title"><span className="red">HUBUNGI</span><br />SAYA</h2>
        </div>

        <div className="kontak-layout">
          <div className="kontak-photo-frame">
            <img src={portrait} alt="Foto Sannia Putri Savera" />
          </div>
          <div className="contact-list">
            {items.map(({ label, value, href, Icon }) => {
              const content = (
                <>
                  <span className="contact-icon"><Icon size={20} /></span>
                  <span>
                    <span className="contact-label">{label}</span>
                    <span className="contact-value">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a className="contact-row" key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div className="contact-row" key={label}>{content}</div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
