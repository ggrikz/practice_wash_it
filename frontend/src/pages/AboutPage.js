import React from 'react';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>О компании Wash it</h1>
        <div className="about-card">
          <p><strong>Wash it</strong> — это не просто химчистка. Мы создали сервис, который берет на себя все заботы о вашем гардеробе.</p>
          <div className="about-grid">
            <div className="about-item">
              <h3>Бережно</h3>
              <p>Используем биоразлагаемые немецкие средства.</p>
            </div>
            <div className="about-item">
              <h3>Быстро</h3>
              <p>Чистим и возвращаем вещи в кратчайшие сроки.</p>
            </div>
            <div className="about-item">
              <h3>Удобно</h3>
              <p>Забираем грязное — привозим чистое.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;