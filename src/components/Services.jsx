import './Services.css';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Web sayt yaratish',
      description: 'Zamonaviy va responsive web saytlarini React, JavaScript va HTML/CSS dan foydalanib yarataman. SEO-ga mos tuzilgan, yuqori tezlikli saytlarni taqdim qilaman.',
      icon: '🌐',
    },
    {
      id: 2,
      title: 'UI/UX dizayn',
      description: 'Foydalanuvchi-markazli dizayn yaratish. Qo\'lay, intuitiv interfeys va vizual identitet yaratamiz. Figma va boshqa dizayn vositalaridan foydalanaman.',
      icon: '🎨',
    },
    {
      id: 3,
      title: 'Responsive dizayn',
      description: 'Barcha qurilmalarda mukammal ishlaydi. Mobil, planshet, desktopda saytingiz muammosiz ko\'rinadi. Mobile-first yondashuv qo\'llaydi.',
      icon: '📱',
    },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Xizmatlar</h2>
          <div className="title-underline"></div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
