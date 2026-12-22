import { personalInfo } from '../data/portfolio';

export function IdCard() {
  return (
    <section id="id-card" className="bg-[#111111] py-10 lg:py-16 px-6 sm:px-10 lg:px-14 border-t border-[#1f1f1f] scroll-mt-20">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-start justify-between text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold mb-8">
          <span>PORTOFOLIO SANNIA</span>
          <span>9 AGUSTUS 2008</span>
        </div>

        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-12 break-words">
            <span className="block">KARTU</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>IDENTITAS</span>
          </h2>

          <div className="lanyard-wrap flex justify-center" style={{ perspective: '1200px' }}>
            <div className="lanyard relative flex flex-col items-center">
              <div className="lanyard-strap">
                <div className="lanyard-loop" />
                <div className="lanyard-strand lanyard-strand-left" />
                <div className="lanyard-strand lanyard-strand-right" />
              </div>

              <div className="lanyard-clip" />

              <div className="id-card-flip relative w-[260px] h-[164px]" style={{ transformStyle: 'preserve-3d' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#111111] border-2 border-[#efefef] z-10" />
                <div className="absolute inset-0 border border-[#ffffff]/40 bg-[#1a1a1a] shadow-xl shadow-black/50 overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
                  <div className="bg-[#ffffff] text-[#111111] px-4 py-2 flex items-center justify-between">
                    <span className="font-heading text-base tracking-wider">SANNIA<span>.</span></span>
                    <span className="text-[8px] font-bold tracking-[0.2em] uppercase">ID Card</span>
                  </div>
                  <div className="flex gap-3 p-4">
                    <div className="w-[62px] h-[80px] shrink-0 border border-dashed border-[#ffffff]/40 flex items-center justify-center text-[#efefef]/50">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.5-4.5 3 3L15 11l5 5M4 4h16v16H4z" />
                        <circle cx="9" cy="9" r="2" strokeWidth={1} />
                      </svg>
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <div>
                        <p className="text-[8px] tracking-[0.15em] uppercase text-[#efefef]/50">Nama</p>
                        <p className="font-heading text-base leading-tight text-[#ffffff] truncate">{personalInfo.name}</p>
                      </div>
                      <div>
                        <p className="text-[8px] tracking-[0.15em] uppercase text-[#efefef]/50">Sekolah</p>
                        <p className="text-[#efefef] text-[10px] leading-tight">SMK NEGERI 1 BOYOLANGU</p>
                      </div>
                      <p className="font-mono text-[9px] tracking-[0.1em] text-[#efefef]/70">PS - 09.08.2008</p>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border border-[#ffffff]/40 bg-[#1a1a1a] shadow-xl shadow-black/50 overflow-hidden flex flex-col" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <div className="bg-[#ffffff] text-[#111111] px-4 py-2 flex items-center justify-between">
                    <span className="font-heading text-base tracking-wider">SANNIA<span>.</span></span>
                    <span className="text-[8px] font-bold tracking-[0.2em] uppercase">ID Card</span>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div>
                        <p className="text-[8px] tracking-[0.15em] uppercase text-[#efefef]/50">Tempat, Tgl Lahir</p>
                        <p className="text-[#efefef] text-[10px]">{personalInfo.birthPlace}, {personalInfo.birthDate}</p>
                      </div>
                      <div>
                        <p className="text-[8px] tracking-[0.15em] uppercase text-[#efefef]/50">Kontak</p>
                        <p className="text-[#efefef] text-[10px]">@sannia_vera</p>
                      </div>
                    </div>
                    <div className="flex gap-[2px]">
                      {Array.from({ length: 22 }, (_, i) => (
                        <span key={i} className="bg-[#efefef]" style={{ width: i % 3 === 0 ? 2 : 1, height: 16 }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
