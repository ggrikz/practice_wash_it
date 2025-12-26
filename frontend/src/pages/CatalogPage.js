import React, { useEffect, useState } from 'react';
import { getServiceTypes } from '../services/serviceTypeService';
import { getItems } from '../services/itemService';
import { getCategories } from '../services/categoryService';
import { FiShoppingCart } from 'react-icons/fi';
import './CatalogPage.css';

// Импорт ваших локальных изображений
import shubaImg from '../shuba.png';
import zhiletImg from '../zhilet.png';
import towelImg from '../towel.png';
import kepkaImg from '../kepka.png';
import dublenkaImg from '../dublenka.png';
import kombezImg from '../kombez.png';
import konvertImg from '../konvert.png';

function CatalogPage() {
  const [serviceTypes, setServiceTypes] = useState([]);
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const localImages = {
    1: shubaImg,
    2: zhiletImg,
    3: towelImg,
    4: kepkaImg,
    5: dublenkaImg,
    6: kombezImg,
    7: konvertImg,
  };

  // --- НОВАЯ ФУНКЦИЯ ДОБАВЛЕНИЯ В КОРЗИНУ ---
  const addToCart = (item) => {
    // 1. Берем текущую корзину из хранилища (или создаем пустой массив)
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 2. Ищем, нет ли уже такого товара в корзине
    const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);

    if (existingItemIndex !== -1) {
      // Если есть — увеличиваем количество
      cart[existingItemIndex].quantity += 1;
    } else {
      // Если нет — добавляем новый объект (копируем данные товара + ставим quantity: 1)
      cart.push({ ...item, quantity: 1 });
    }

    // 3. Сохраняем обновленный массив обратно в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Опционально: уведомление пользователю
    alert(`Товар "${item.name}" добавлен в корзину!`);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const responses = await Promise.allSettled([
          getServiceTypes(),
          getItems(),
          getCategories()
        ]);

        const stRes = responses[0].status === 'fulfilled' ? responses[0].value.data : [];
        const itRes = responses[1].status === 'fulfilled' ? responses[1].value.data : [];
        const catRes = responses[2].status === 'fulfilled' ? responses[2].value.data : [];

        setServiceTypes(stRes);
        setItems(itRes);
        setCategories(catRes);
      } catch (err) {
        console.error('Критическая ошибка:', err);
        setError("Ошибка при получении данных от сервера.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getCategoryName = (catId) => {
    const category = categories.find(c => Number(c.id) === Number(catId));
    return category ? category.name : "Общая категория";
  };

  if (loading) return <div className="loader"><h1>Загрузка...</h1></div>;
  if (error) return <div className="error-message"><h1>{error}</h1></div>;

  return (
    <div className="catalog-page">
      <h1>Каталог услуг</h1>

      {serviceTypes.length === 0 && <p className="empty-msg">Список услуг пуст.</p>}

      {serviceTypes.map((type) => {
        const itemsForType = items.filter(
          (item) => Number(item.id_service_type) === Number(type.id)
        );

        if (itemsForType.length === 0) return null;

        return (
          <div key={type.id} className="service-type-block">
            <h2 className="service-type-title">{type.name}</h2>
            <div className="items-grid">
              {itemsForType.map((item) => (
                <div key={item.id} className="item-card">
                  <div className="item-image-container">
                    <img 
                      src={localImages[item.id] || item.imageUrl || `https://via.placeholder.com/300x200?text=${item.name}`} 
                      alt={item.name} 
                      className="item-image"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Ошибка+загрузки'; }}
                    />
                  </div>
                  <div className="item-info">
                    <p className="item-category-tag">{getCategoryName(item.id_category)}</p>
                    <h3>{item.name}</h3>
                    <p className="item-price">{item.price.toLocaleString()} ₽</p>
                    
                    {/* ТУТ ДОБАВЛЕН onClick */}
                    <button 
                        className="btn-cart" 
                        onClick={() => addToCart(item)}
                    >
                      <FiShoppingCart size={18} /> <span>В корзину</span>
                    </button>

                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CatalogPage;