import { personalInfo } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="bg-[#111111] relative overflow-hidden scroll-mt-20 border-t border-[#1f1f1f]">
      <div className="relative max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-16 lg:pb-24 min-h-screen">

        <div className="max-w-[1100px]" data-reveal>
          <h2 className="font-heading leading-[0.85] tracking-[-0.02em] text-[15vw] sm:text-[11vw] lg:text-[8vw] text-[#ffffff] mb-10 break-words">
            <span className="block">TENTANG</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>SAYA</span>
          </h2>

          <div className="space-y-5 text-[#efefef] text-[15px] sm:text-[17px] leading-[1.75] max-w-[820px]">
            <p>Halo, Nama saya {personalInfo.name}.<br />Lahir di {personalInfo.birthPlace}, {personalInfo.birthDate}.</p>
            <p>Sekarang saya sedang sekolah di {personalInfo.currentSchool} dan sekarang sedang melakukan PKL &quot;Praktek Kerja Lapangan&quot; di {personalInfo.currentInternship} yang bertempat di {personalInfo.internshipLocation}.</p>
            <p>Hobi saya : {personalInfo.hobbies.join(', ').toLowerCase()}.</p>
            <p>Cita - cita saya : {personalInfo.goals.join(', ')}, dll (karena saya memiliki plan A-Z untuk cita - cita saya)</p>
          </div>

          <div className="mt-14 mx-auto max-w-[980px] px-6 space-y-3 text-center text-[#efefef] text-[18px] sm:text-[24px] leading-[1.7] italic font-semibold">
            <p>&quot;Setiap masalah pasti ada jalan keluarnya, Ikuti alurnya saja,</p>
            <p>Jika aku tidak punya jalan maka aku akan membuatnya sendiri,</p>
            <p>Tetap semangat, ramah, ceria, dan selalu kuatkan mental&quot;</p>
          </div>
        </div>
      </div>
    </section>
  );
}
