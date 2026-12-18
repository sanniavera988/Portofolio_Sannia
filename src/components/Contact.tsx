export function Contact() {
  return (
    <section id="contact" className="relative min-h-screen overflow-hidden bg-[#111111] border-t border-[#1f1f1f] scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_#242424_0%,_#111111_70%)]" />

      <div className="relative max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 min-h-screen flex flex-col pt-8 pb-10">
        <div className="flex items-start justify-between text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold mb-6">
          <span>PORTOFOLIO SANNIA</span>
          <span>9 AGUSTUS 2008</span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <h2 className="font-heading leading-[0.9] tracking-[-0.02em] text-[22vw] sm:text-[16vw] lg:text-[12vw] text-[#ffffff] whitespace-nowrap">
            <span className="block">THANK</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>YOU</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
