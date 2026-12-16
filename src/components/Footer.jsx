import { profil } from '../data.js';
import { ArrowUpIcon } from './icons.jsx';
const year = new Date().getFullYear();

export default function Footer({ go }) {
  const toTop = (e) => {
    e.preventDefault();
    if (go) go('beranda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo" aria-hidden="true">S</span>
          <p className="footer-text"><strong>{profil.nama}</strong> - Frontend Developer &amp; UI/UX Designer</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#/tentang">Tentang</a>
          <a href="#/proyek">Proyek</a>
          <a href="#/kontak">Kontak</a>
        </nav>
        <a href="#/beranda" className="to-top" aria-label="Kembali ke atas" onClick={toTop}>
          <ArrowUpIcon size={18} />
        </a>
        <p className="copyright">© {year} {profil.nama} - Dibuat di Indonesia</p>
      </div>
    </footer>
  );
}
