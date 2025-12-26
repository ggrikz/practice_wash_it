import React from 'react';
import './PickupPage.css';

function PickupPage() {
  const points = [
    { id: 1, address: 'ул. Ленина, д. 10', time: '09:00 - 21:00', phone: '+7 (999) 000-01-01' },
    { id: 2, address: 'пр. Мира, д. 45 (ТЦ "Центр")', time: '10:00 - 22:00', phone: '+7 (999) 000-01-02' },
    { id: 3, address: 'ул. Пушкина, д. 5', time: '08:00 - 20:00', phone: '+7 (999) 000-01-03' }
  ];

  return (
    <div className="pickup-page">
      <h1>Пункты приема</h1>
      <p className="subtitle">Вы можете сдать и забрать вещи в любом из наших филиалов</p>
      <div className="points-grid">
        {points.map(point => (
          <div key={point.id} className="point-card">
            <h3>{point.address}</h3>
            <p><strong>Режим работы:</strong> {point.time}</p>
            <p><strong>Телефон:</strong> {point.phone}</p>
            <button className="map-btn">Показать на карте</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PickupPage;