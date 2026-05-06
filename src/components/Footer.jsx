import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Velonix</h3>
            <p>Zamonaviy veb-saytlar yaratishda mutaxassis</p>
          </div>

          <div className="footer-section">
            <h4>Tezkor Havolalar</h4>
            <ul>
              <li><a href="#home">Asosiy</a></li>
              <li><a href="#about">Men haqimda</a></li>
              <li><a href="#services">Xizmatlar</a></li>
              <li><a href="#work">Ishlar</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Ijtimoiy</h4>
            <div className="social-links">
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="GitHub">◉</a>
              <a href="#" aria-label="Email">@</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          
        </div>
      </div>
    </footer>
  );
}
