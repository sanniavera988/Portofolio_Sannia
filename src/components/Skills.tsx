import { softSkills, hardSkills } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="bg-[#111111] relative overflow-hidden border-t border-[#1f1f1f] scroll-mt-20">
      <div className="relative max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-16 lg:pb-24 min-h-screen">

        <div className="max-w-[1200px]" data-reveal>
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-10 break-words">
            <span className="block">KETERAMPILAN</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>PRIBADI</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-10 max-w-[980px]">
            <div>
              <h3 className="font-heading text-3xl sm:text-4xl text-[#efefef] mb-5 tracking-wide">SOFT SKILL</h3>
              <ul className="space-y-2.5">
                {softSkills.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[#efefef] text-[15px] sm:text-[17px]">
                    <span className="mt-[9px] w-1.5 h-1.5 bg-[#efefef] rounded-full shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-3xl sm:text-4xl text-[#efefef] mb-5 tracking-wide">HARD SKILL</h3>
              <ul className="space-y-2.5">
                {hardSkills.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[#efefef] text-[15px] sm:text-[17px]">
                    <span className="mt-[9px] w-1.5 h-1.5 bg-[#efefef] rounded-full shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
