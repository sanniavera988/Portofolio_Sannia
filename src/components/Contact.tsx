import sanniaCutout from '../assets/sannia-cutout.png';

export function Contact() {
  return (
    <section id="contact" className="relative min-h-screen overflow-hidden bg-[#111111] border-t border-[#1f1f1f] scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#2a2a2a_0%,_#111111_65%)]" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 min-h-screen flex flex-col pt-8 pb-10">
        <div className="flex items-start justify-between text-[11px] sm:text-[13px] tracking-[0.18em] uppercase text-[#efefef] font-semibold">
          <span>PORTOFOLIO SANNIA</span>
          <span>9 AGUSTUS 2008</span>
        </div>

        <div className="flex-1 flex items-center justify-center py-4 sm:py-6">
          <div className="relative w-full h-[58vh] min-h-[380px] sm:h-[68vh] sm:min-h-[460px] max-h-[680px] border border-[#ffffff]/40 rounded-lg sm:rounded-xl overflow-hidden flex flex-col items-center justify-center gap-2 sm:gap-4">
            <h2 className="sr-only">Thank You</h2>

            <span
              aria-hidden="true"
              className="relative z-10 font-heading uppercase leading-[0.85] tracking-[0.03em] text-[32vw] sm:text-[28vw] lg:text-[24vw] xl:text-[length:min(25vw,25rem)] text-[#ffffff] select-none whitespace-nowrap text-center"
            >
              THANK
            </span>

            <img
              src={sanniaCutout}
              alt="Sannia"
              className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 h-[92%] sm:h-[96%] w-auto max-w-[92%] object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            />

            <span
              aria-hidden="true"
              className="relative z-30 pointer-events-none font-heading uppercase leading-[0.85] tracking-[0.02em] text-[22vw] sm:text-[17vw] lg:text-[15vw] xl:text-[14rem] text-transparent select-none whitespace-nowrap text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
              style={{ WebkitTextStroke: '2px #ffffff' }}
            >
              YOU
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
