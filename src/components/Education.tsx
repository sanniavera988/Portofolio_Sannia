import { education } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="bg-[#111111] py-10 lg:py-16 px-6 sm:px-10 lg:px-14 overflow-hidden border-t border-[#1f1f1f] scroll-mt-20">
      <div className="relative max-w-[1600px] mx-auto min-h-screen">

        <div className="max-w-[1100px]" data-reveal>
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-10 break-words">
            <span className="block">PENDIDIKAN</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>SAYA</span>
          </h2>
          <div className="w-full max-w-[1100px]">
            {education.map((item) => (
              <div key={item.school} className="grid grid-cols-[1fr_120px] sm:grid-cols-[1fr_200px] gap-6 py-5 items-center border-b border-[#2a2a2a]">
                <h3 className="text-[#efefef] text-base sm:text-[1.15rem] font-semibold normal-case tracking-normal" style={{fontFamily:'DM Sans, sans-serif'}}>{item.school}</h3>
                <span className="text-[#efefef]/80 text-sm sm:text-base font-medium text-right">{item.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
