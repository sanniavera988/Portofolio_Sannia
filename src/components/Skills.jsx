import { skills } from "../data.js";
import portrait from "../assets/photos/portrait4.png";

export default function Skills() {
  return (
    <section className="slide" id="skills">
      <div className="slide-inner">
        <div className="brand-bar">
          <span className="brand-left">PORTOFOLIO SANNIA</span>
          <span className="brand-right">9 AGUSTUS 2008</span>
        </div>

        <div className="section-head">
          <h2 className="display-title"><span className="red">KETERAMPILAN</span><br />PRIBADI</h2>
        </div>

        <div className="skills-layout">
          <div className="skills-photo">
            <div className="skills-photo-frame">
              <img src={portrait} alt="Foto Sannia Putri Savera" />
            </div>
          </div>

          <div className="skills-cols">
            <div className="skill-col">
              <h3 className="skill-col-title">SOFT <span className="red">SKILL</span></h3>
              <ul className="skill-list">
                {skills.softSkills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="skill-col">
              <h3 className="skill-col-title">HARD <span className="red">SKILL</span></h3>
              <ul className="skill-list">
                {skills.hardSkills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
