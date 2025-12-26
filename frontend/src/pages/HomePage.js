import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './HomePage.css';
import heroImage from '../hero.png';

function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    // Если в URL есть #delivery, скроллим к блоку
    if (hash === '#delivery') {
      const element = document.getElementById('delivery');
      if (element) {
        // Небольшая задержка, чтобы страница успела отрисоваться
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-left">
          <h1>Сеть химчисток и прачечных</h1>
          <p>Мы предоставляем профессиональные услуги по чистке, глажке и доставке одежды.</p>
        </div>
        <div className="hero-right">
          <img src={heroImage} alt="Химчистка" className="hero"/>
        </div>
      </section>

      {/* ДОБАВЛЕН ID="delivery" */}
      <section id="delivery" className="delivery-section" style={{ paddingTop: '100px' }}>
        <h2>Химчистка с доставкой</h2>
        <div className="delivery-steps">
          <div className="delivery-step">
            <span className="step-number">1</span>
            <p>Оформите заявку на сайте</p>
          </div>
          <div className="delivery-step">
            <span className="step-number">2</span>
            <p>Заберем ваши вещи в назначенное время</p>
          </div>
          <div className="delivery-step">
            <span className="step-number">3</span>
            <p>Проведем приемку ваших вещей</p>
            <p>Почистим, отпарим, отгладим и упакуем</p>
          </div>
          <div className="delivery-step">
            <span className="step-number">4</span>
            <p>Доставим обратно в назначенное время</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;