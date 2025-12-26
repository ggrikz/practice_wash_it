import React, { useState, useEffect } from 'react';
import { getUsers, createOrder, createOrderItem } from '../services/orderService';
import { FiTrash2, FiShoppingBag, FiTruck, FiClock } from 'react-icons/fi';
import './CartPage.css';

// Импорт изображений (убедитесь, что пути верны)
import shubaImg from '../shuba.png';
import zhiletImg from '../zhilet.png';
import towelImg from '../towel.png';

function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const [isOrdering, setIsOrdering] = useState(false);
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [dates, setDates] = useState({ pickup: '', delivery: '' });

    const localImages = {
        1: shubaImg,
        2: zhiletImg,
        3: towelImg
    };

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(savedCart);
    }, []);

    const totalSum = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const removeItem = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const handleOrderSubmit = async (e) => {
        e.preventDefault();
        try {
            // 1. Авторизация (поиск пользователя в БД)
            const usersRes = await getUsers();
            const user = usersRes.data.find(u => u.email === credentials.email && u.password === credentials.password);

            if (!user) {
                alert("Ошибка: Неверный email или пароль!");
                return;
            }

            // 2. Подготовка данных для заказа
            // id_status: 1 — это статус "В обработке", который мы обсудили
            const orderPayload = {
                id_user: user.id,
                id_address: 1, 
                id_status: 1, 
                pickup_datetime: new Date(dates.pickup).toISOString(),
                delivery_datetime: new Date(dates.delivery).toISOString()
            };

            console.log("Отправка заказа:", orderPayload);

            // 3. Создание заказа (Order)
            const orderRes = await createOrder(orderPayload);
            
            // Получаем ID созданного заказа. В C# он вернется в поле 'id'
            const newOrderId = orderRes.data.id;
            console.log("Заказ успешно создан. ID заказа:", newOrderId);

            // 4. Создание позиций заказа (OrderItems)
            const itemPromises = cartItems.map(item => {
                const itemPayload = {
                    id_order: newOrderId,
                    id_item: item.id,
                    quantity: item.quantity
                };
                console.log("Добавление товара в заказ:", itemPayload);
                return createOrderItem(itemPayload);
            });

            await Promise.all(itemPromises);

            alert(`Заказ №${newOrderId} успешно оформлен и принят в обработку!`);
            
            // Очистка
            localStorage.removeItem('cart');
            window.location.href = '/'; 

        } catch (err) {
            // Выводим подробности ошибки в консоль для отладки
            console.error("Критическая ошибка при оформлении:", err.response?.data || err.message);
            alert(`Ошибка сервера: ${err.response?.data?.title || "Проверьте соединение с БД"}`);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty-state">
                <FiShoppingBag size={80} />
                <h1>Ваша корзина пуста</h1>
                <p>Выберите услуги в нашем каталоге.</p>
                <a href="/catalog" className="btn-back-catalog">В каталог</a>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="cart-layout">
                <div className="cart-main">
                    <h2 className="section-title">Ваша корзина</h2>
                    <div className="cart-items-list">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-card">
                                <img 
                                    src={localImages[item.id] || item.imageUrl || `https://via.placeholder.com/100`} 
                                    alt={item.name} 
                                    className="cart-item-img"
                                />
                                <div className="cart-card-info">
                                    <h3>{item.name}</h3>
                                    <p className="item-meta">Количество: <strong>{item.quantity} шт.</strong></p>
                                </div>
                                <div className="cart-card-price">
                                    <p>{(item.price * item.quantity).toLocaleString()} ₽</p>
                                    <button onClick={() => removeItem(item.id)} className="btn-delete">
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cart-sidebar">
                    <div className="summary-card">
                        <h3>Детали заявки</h3>
                        <div className="summary-total">
                            <span>Общая сумма:</span>
                            <span className="total-amount">{totalSum.toLocaleString()} ₽</span>
                        </div>

                        {!isOrdering ? (
                            <button className="btn-proceed" onClick={() => setIsOrdering(true)}>
                                Оформить заявку
                            </button>
                        ) : (
                            <form className="checkout-form" onSubmit={handleOrderSubmit}>
                                <div className="form-group">
                                    <label>Email аккаунта</label>
                                    <input 
                                        type="email" required placeholder="user@example.com"
                                        onChange={e => setCredentials({...credentials, email: e.target.value})}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Пароль</label>
                                    <input 
                                        type="password" required placeholder="••••••••"
                                        onChange={e => setCredentials({...credentials, password: e.target.value})}
                                    />
                                </div>
                                
                                <div className="form-row">
                                    <div className="form-group">
                                        <label><FiClock /> Забор вещей</label>
                                        <input 
                                            type="datetime-local" required
                                            onChange={e => setDates({...dates, pickup: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label><FiTruck /> Доставка</label>
                                        <input 
                                            type="datetime-local" required
                                            onChange={e => setDates({...dates, delivery: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn-confirm">Подтвердить</button>
                                <button type="button" className="btn-cancel" onClick={() => setIsOrdering(false)}>Назад</button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartPage;