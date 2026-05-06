import './Work.css';

export default function Work() {
  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'React / Node.js',
      image: 'https://onecloudsuite.com/wp-content/uploads/2021/03/one-Cloud-Suite-main-image-1024x853.png',
      description: 'Toq e-tijorat platformasi, to\'liq to\'lov tizimi bilan',
      
    },
    {
      id: 2,
      title: 'Travel App',
      category: 'React Native',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=400&fit=crop',
      description: 'Sayohat rejasini shakllantiradigan mobil ilova',
    },
    {
      id: 3,
      title: 'Dashboard',
      category: 'React / Charts',
      image: 'https://www.finereport.com/en/wp-content/uploads/2020/03/04.gif',
      description: 'Biznes analitika uchun realni vaqtda dashboard',
    },
    {
      id: 4,
      title: 'Blog Platform',
      category: 'Next.js / CMS',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjoeScl9kScpZDvkAgyh778smvVy6-vESBJw&s',
      description: 'Xabar va maqolalarni boshqarish platformasi',
    },
    {
      id: 5,
      title: 'Social Network',
      category: 'React / Firebase',
      image: 'https://helios-i.mashable.com/imagery/articles/03Vc7iY6TVZRFioFZATniJE/hero-image.fill.size_1200x675.v1737640754.jpg',
      description: 'Ijtimoiy tarmoq – yangi do\'stlarni topish',
    },
    {
      id: 6,
      title: 'Portfolio Site',
      category: 'React / CSS',
      image: 'https://img.freepik.com/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010133.jpg?semt=ais_hybrid&w=740&q=80',
      description: 'Shaxsiy portfolio veb-sayt',
    },
  ];

  return (
    <section id="work" className="work">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Mening Ishlarim</h2>
          <div className="title-underline"></div>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image" style={{ backgroundImage: `url(${project.image})` }}></div>
              <div className="project-overlay">
                <h3>{project.title}</h3>
                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>
                <button className="btn-view">Ko'rish</button>
              </div>
            </div>
            
          ))}
          
        </div>
      </div>
    </section>
  );
}
