import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolio';

const navItems = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Pendidikan', href: '#education' },
  { label: 'Skill', href: '#skills' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Project', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');


  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.querySelector(navItems[i].href);
        if (el && el.getBoundingClientRect().top <= 140) { setActive(navItems[i].href); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#111111]/95 backdrop-blur-md border-b border-[#222] shadow-lg shadow-black/30' : 'bg-[#111111]/70 backdrop-blur-sm border-b border-transparent'}`}>
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button onClick={() => go('#home')} className="font-heading text-xl tracking-wider text-[#efefef] hover:text-[#ffffff] transition-colors">
              SANNIA<span className="text-[#ffffff]">.</span>
            </button>
            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((n) => (
                <button key={n.href} onClick={() => go(n.href)} className={`text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${active === n.href ? 'text-[#ffffff]' : 'text-[#efefef]/70 hover:text-[#efefef]'}`}>
                  {n.label}
                </button>
              ))}
            </div>
            <a href={personalInfo.socialLinks.instagram.url} target="_blank" rel="noreferrer" className="group hidden lg:inline-flex items-center gap-2 px-4 py-2 border border-[#ffffff] text-[#efefef] text-xs font-semibold tracking-widest uppercase hover:bg-[#ffffff] hover:text-[#111111] transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffffff] group-hover:bg-[#111111] transition-colors" />
              Let&apos;s Talk
            </a>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-[#efefef]" aria-label="Menu">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeWidth={1.5} d={open ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"} /></svg>
            </button>
          </div>
          {open && (
            <div className="lg:hidden pb-6 border-t border-[#222] bg-[#111111]/95">
              <div className="flex flex-col pt-4 gap-1">
                {navItems.map((n) => (
                  <button key={n.href} onClick={() => go(n.href)} className={`text-left px-2 py-3 text-sm tracking-widest uppercase ${active === n.href ? 'text-[#ffffff]' : 'text-[#efefef]/80'}`}>{n.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

    </>
  );
}
