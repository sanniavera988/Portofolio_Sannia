export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#111111] scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#2a2a2a_0%,_#111111_65%)]" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 min-h-screen flex flex-col pt-28 pb-10">
        <div className="flex items-start justify-between text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold">
          <span>PORTOFOLIO SANNIA</span>
          <span>9 AGUSTUS 2008</span>
        </div>
        <div className="flex-1 flex items-center">
          <h1 className="font-heading leading-[0.85] tracking-[-0.02em] text-[22vw] sm:text-[16vw] lg:text-[12vw] text-[#ffffff]">
            <span className="block">PORTOFOLIO</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>SANNIA</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
