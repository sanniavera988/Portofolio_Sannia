import { projects } from '../data/portfolio';

export function Projects() {
  const left = projects.slice(0, 7);
  const right = projects.slice(7);

  return (
    <section id="projects" className="bg-[#111111] py-10 lg:py-16 px-6 sm:px-10 lg:px-14 border-t border-[#1f1f1f] overflow-hidden min-h-screen scroll-mt-20">
      <div className="relative max-w-[1600px] mx-auto">

        <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-12 break-words">
          <span className="block">PROJECT SAYA</span>
          <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>SELAMA PKL</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-4 max-w-[1300px]" data-reveal>
          <ul className="space-y-4">
            {left.map((p) => (
              <li key={p} className="flex gap-4 text-[#efefef] text-lg sm:text-2xl leading-snug">
                <span className="mt-2.5 w-2 h-2 rounded-full bg-[#efefef] shrink-0" />
                <span style={{fontFamily:'DM Sans, sans-serif'}}>{p}</span>
              </li>
            ))}
          </ul>
          <ul className="space-y-4">
            {right.map((p) => (
              <li key={p} className="flex gap-4 text-[#efefef] text-lg sm:text-2xl leading-snug">
                <span className="mt-2.5 w-2 h-2 rounded-full bg-[#efefef] shrink-0" />
                <span style={{fontFamily:'DM Sans, sans-serif'}}>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
