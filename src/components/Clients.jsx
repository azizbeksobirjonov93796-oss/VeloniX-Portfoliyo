import './Clients.css';

export default function Clients() {
  const testimonials = [
    {
      id: 1,
      name: 'Azizbek Sobirjonov',
      company: 'TechStart',
      text: 'Azizbekni loyihasida ishga olganidim, juda professional. Vaqtida, sifatli kod yozadi. Tavsiya qilaman!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Azizbek Sobirjonov',
      company: 'Design Studio',
      text: 'UI/UX dizayndan boshlab dasturlashgacha barcha narsani o\'z vaqtida amalga oshirdi. Qo\'shimcha tavsiyalar berdi.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Azizbek Sobirjonov',
      company: 'E-commerce Solutions',
      text: 'Veb-sayt o\'ta jozibador chiqdi. Responsive dizayn va SEO muammolari mukammal hal qilindi.',
      rating: 5,
    },
  ];

  return (
    <section id="clients" className="clients">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sharhlar</h2>
          <div className="title-underline"></div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="stars">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
