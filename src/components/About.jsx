import './About.css';

export default function About() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'UI/UX'];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Men haqimda</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              Salom! Men Sobirjonov Azizbekman, 25 yashli Frontend dasturchiman. O'zbekistonda bir nechta yil davomida web saytlar yaratishda faol ishlab kelmoqdaman. Men zamonaviy texnologiyalardan foydalanib, foydalanuvchilarga qulay va jozibali interfeys taqdim qilishga ishtiyoqman.
            </p>
            <p>
              Web dizayn va dasturlash sohasida 5+ yil tajribam bor. Men CSS animatsiyalari, responsive dizayn va React frameworkida mutaxassis sifatida kasbiy faoliyat yuritaman. Har bir loyihani to'liq tanqidiy o'ylash bilan yondashman.
            </p>
            <p>
              Bemalol turli turdagi loyihalarni amalga oshira olaman: e-tijorat saytlari, korporativ veb-saytlar, mobil ilovalar va boshqalar. Sizning loyihangizni yanada yaxshi qilishga tayyor!
            </p>
          </div>

          <div className="skills-section">
            <h3>Malakalar</h3>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill} className="skill-card">
                  <span className="skill-name">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
