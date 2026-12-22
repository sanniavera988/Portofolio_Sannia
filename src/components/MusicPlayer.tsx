export function MusicPlayer() {
  return (
    <section id="music-player" className="bg-[#111111] py-10 lg:py-16 px-6 sm:px-10 lg:px-14 border-t border-[#1f1f1f] scroll-mt-20">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-start justify-between text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold mb-8">
          <span>PORTOFOLIO SANNIA</span>
          <span>9 AGUSTUS 2008</span>
        </div>

        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-12 break-words">
            <span className="block">MUSIC</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>PLAYER</span>
          </h2>

          <div className="flex justify-center py-8">
            <div className="music-player-float w-[300px] rounded-2xl border border-[#ffffff]/20 bg-[#1a1a1a]/90 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#efefef]/60">Now Playing</p>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#efefef]/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#efefef]/40" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#efefef]/25" />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="music-vinyl relative w-16 h-16 shrink-0 rounded-full bg-[#111111] border border-[#ffffff]/30 flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full border border-[#ffffff]/20" />
                  <div className="absolute inset-4 rounded-full border border-[#ffffff]/15" />
                  <div className="w-4 h-4 rounded-full bg-[#efefef]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-xl leading-tight text-[#ffffff] truncate">Lagu Favorit</p>
                  <p className="text-[#efefef]/60 text-xs truncate">Sannia Putri Savera</p>
                </div>
                <div className="flex items-end gap-[2px] h-5">
                  <span className="music-bar w-[3px] bg-[#efefef]" style={{ height: '40%' }} />
                  <span className="music-bar w-[3px] bg-[#efefef]" style={{ height: '80%' }} />
                  <span className="music-bar w-[3px] bg-[#efefef]" style={{ height: '55%' }} />
                  <span className="music-bar w-[3px] bg-[#efefef]" style={{ height: '100%' }} />
                </div>
              </div>

              <div className="mt-5">
                <div className="h-1 rounded-full bg-[#ffffff]/20 overflow-hidden">
                  <div className="music-progress h-full w-1/3 bg-[#ffffff]" />
                </div>
                <div className="flex justify-between text-[10px] text-[#efefef]/50 mt-1.5 font-mono">
                  <span>01:12</span>
                  <span>03:45</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-5">
                <svg className="w-5 h-5 text-[#efefef]/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zm3.5 7l8-6v12z" /></svg>
                <div className="w-11 h-11 rounded-full bg-[#ffffff] text-[#111111] flex items-center justify-center shadow-lg shadow-black/40">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </div>
                <svg className="w-5 h-5 text-[#efefef]/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM6 6l8 6-8 6z" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
