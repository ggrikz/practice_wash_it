import { useEffect, useState } from 'react';
import './Footer.css';

function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Проверяем, долистал ли пользователь до конца страницы
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;

      if (scrollPosition >= pageHeight - 50) { // 50px до конца
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className={`footer ${visible ? 'visible' : ''}`}>
      <div className="footer-top">
        <img src="/logo.png" alt="Логотип" className="footer-logo" />
        <div className="footer-contact">
          <p>Телефон: +7 (999) 999-99-99</p>
          <p>Email: info@company.com</p>
          <p>Адрес: г. Киров, ул. Примерная, 1</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025</p>
      </div>
    </footer>
  );
}

export default Footer;