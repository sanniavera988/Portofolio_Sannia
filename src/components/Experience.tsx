import { experiences } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="bg-[#111111] relative overflow-hidden border-t border-[#1f1f1f] scroll-mt-20">
      <div className="relative max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-16 lg:pb-24 min-h-screen">

        <div className="max-w-[1100px]" data-reveal>
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-10 break-words">
            <span className="block">PENGALAMAN</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>HIDUP</span>
          </h2>

          <div className="space-y-10 max-w-[980px]">
            {experiences.map((exp) => (
              <div key={exp.title}>
                <h3 className="text-[#efefef] text-xl sm:text-2xl font-bold mb-3 normal-case tracking-normal" style={{fontFamily:'DM Sans, sans-serif'}}>{exp.title}</h3>
                <p className="text-[#efefef]/90 text-[14px] sm:text-[16px] leading-[1.8]">
                  {exp.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
