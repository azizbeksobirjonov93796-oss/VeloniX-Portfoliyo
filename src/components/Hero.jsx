import { useState, useEffect } from 'react';
import './Hero.css';


export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div
        className="hero-background"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop)',
        }}
      ></div>
      <div className="hero-overlay"></div>

      <div className={`hero-content ${mounted ? 'loaded' : ''}`}>
        <div className="profile-image-wrapper">
          <img
            src="https://i.postimg.cc/N2mSG4pR/548e1f18-8b9b-41fa-bc45-903cd616184a.png"
            alt="Profile"
            className="profile-image"
          />
        </div>

        <h1 className="hero-title">Salom, men Sobirjonov Azizbekman</h1>
        <p className="hero-subtitle">Men Frontend dasturchiman</p>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToWork}>
            Loyihalarimni ko'rish
          </button>
          <button className="btn btn-secondary" onClick={scrollToContact}>
            
            Bog'lanish
          </button>
        </div>
      </div>

    
    </section>
  );
}
