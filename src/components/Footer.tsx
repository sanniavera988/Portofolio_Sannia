import { personalInfo } from '../data/portfolio';

export function Footer() {
  const items = [
    { label: 'Instagram', href: personalInfo.socialLinks.instagram.url },
    { label: 'TikTok', href: personalInfo.socialLinks.tiktok.url },
    { label: 'GitHub', href: personalInfo.socialLinks.github.url },
    { label: 'Discord', href: personalInfo.socialLinks.discord.url },
    { label: 'WhatsApp', href: personalInfo.socialLinks.whatsapp.url },
  ];

  return (
    <footer className="bg-[#111111] border-t border-[#1f1f1f] py-12 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1600px] mx-auto grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-heading text-3xl tracking-wider text-[#efefef]">SANNIA<span className="text-[#ffffff]">.</span></p>
          <p className="text-[#efefef]/40 text-sm mt-2">{personalInfo.name} &mdash; {personalInfo.currentSchool}</p>
        </div>

        <div className="md:justify-self-end">
          <p className="text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold mb-4">Hubungi Saya</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#efefef]/70">
            {items.map((it) => (
              <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className="hover:text-[#ffffff] hover:underline underline-offset-4 transition-colors">
                {it.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto mt-10 pt-5 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="text-[#efefef]/30 text-[11px] tracking-[0.15em] uppercase">Portofolio Sannia &mdash; 9 Agustus 2008</p>
        <p className="text-[#efefef]/30 text-[11px] tracking-[0.15em] uppercase">&copy; {new Date().getFullYear()} {personalInfo.name}</p>
      </div>
    </footer>
  );
}
