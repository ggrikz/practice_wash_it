import React, { useState, useEffect } from 'react';
import { 
    getUsers, getOrders, getAddresses, getOrderStatuses, 
    getOrderItems, getItems 
} from '../services/orderService';
import { FiUser, FiMapPin, FiPackage, FiLogOut, FiPlus } from 'react-icons/fi';
import './AccountPage.css';

function AccountPage() {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [orderItems, setOrderItems] = useState([]); 
    const [catalogItems, setCatalogItems] = useState([]); 
    const [addresses, setAddresses] = useState([]);
    const [statuses, setStatuses] = useState([]);
    
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [uRes, oRes, aRes, sRes, oiRes, iRes] = await Promise.all([
                    getUsers(),
                    getOrders(),
                    getAddresses(),
                    getOrderStatuses(),
                    getOrderItems(),
                    getItems()
                ]);

                const currentUser = uRes.data.find(u => u.id === Number(userId));
                setUser(currentUser);
                setOrders(oRes.data.filter(o => o.id_user === Number(userId)));
                setAddresses(aRes.data.filter(a => a.id_user === Number(userId)));
                setStatuses(sRes.data);
                setOrderItems(oiRes.data);
                setCatalogItems(iRes.data);
            } catch (err) {
                console.error("Ошибка загрузки данных", err);
            }
        };
        if(userId) fetchData();
    }, [userId]);

    const getOrderComposition = (orderId) => {
        const itemsInOrder = orderItems.filter(oi => oi.id_order === orderId);
        let totalPrice = 0;

        const list = itemsInOrder.map(oi => {
            const itemInfo = catalogItems.find(i => i.id === oi.id_item);
            const price = itemInfo ? itemInfo.price : 0;
            const name = itemInfo ? itemInfo.name : "Услуга";
            totalPrice += price * oi.quantity;

            return {
                name,
                quantity: oi.quantity,
                cost: price * oi.quantity
            };
        });

        return { list, totalPrice };
    };

    const getStatusName = (id) => {
        const st = statuses.find(s => s.id === id);
        return st ? st.name : "В обработке";
    };

    const handleLogout = () => {
        localStorage.removeItem('userId');
        window.location.href = '/login';
    };

    if (!user) return <div className="loading-screen">Загрузка профиля...</div>;

    return (
        <div className="account-page">
            <div className="account-content-wrapper"> {/* Добавлена обертка */}
                <header className="account-header">
                    <h2>Личный кабинет</h2>
                    <button className="btn-logout" onClick={handleLogout}>
                        <FiLogOut /> Выйти
                    </button>
                </header>

                <div className="account-layout">
                    {/* ЛЕВАЯ КОЛОНКА */}
                    <aside className="profile-sidebar">
                        <div className="profile-card">
                            <h3 className="section-title"><FiUser /> Мои данные</h3>
                            <div className="profile-details">
                                <div className="user-avatar">{user.full_name ? user.full_name[0] : "?"}</div>
                                <p className="user-name">{user.full_name}</p>
                                <p className="user-info">{user.email}</p>
                                <p className="user-info">{user.phone}</p>
                            </div>
                        </div>

                        <div className="profile-card address-section">
                            <div className="card-header-flex">
                                <h3 className="section-title"><FiMapPin /> Мои адреса</h3>
                                <button className="btn-add-small" title="Добавить адрес"><FiPlus /></button>
                            </div>
                            <div className="address-list">
                                {addresses.length > 0 ? addresses.map(addr => (
                                    <div key={addr.id} className="address-item">
                                        ул. {addr.street}, д. {addr.house}, кв. {addr.apartment}
                                    </div>
                                )) : <p className="empty-text">Адреса не добавлены</p>}
                            </div>
                        </div>
                    </aside>

                    {/* ПРАВАЯ КОЛОНКА */}
                    <main className="history-section">
                        <h3 className="section-title"><FiPackage /> История заявок</h3>
                        <div className="orders-container">
                            {orders.length > 0 ? [...orders].reverse().map(order => {
                                const { list, totalPrice } = getOrderComposition(order.id);
                                return (
                                    <div key={order.id} className="order-card">
                                        <div className="order-card-top">
                                            <span className="order-id">Заявка №{order.id}</span>
                                            <span className={`status-badge status-${order.id_status}`}>
                                                {getStatusName(order.id_status)}
                                            </span>
                                        </div>
                                        
                                        <div className="order-date-row">
                                            Дата забора: {new Date(order.pickup_datetime).toLocaleDateString()}
                                        </div>

                                        <div className="order-items-table">
                                            {list.map((item, idx) => (
                                                <div key={idx} className="order-item-row">
                                                    <span className="item-name">{item.name}</span>
                                                    <span className="item-qty">{item.quantity} шт.</span>
                                                    <span className="item-cost">{item.cost} ₽</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="order-card-footer">
                                            <span className="total-label">Итого:</span>
                                            <span className="total-value">{totalPrice} ₽</span>
                                        </div>
                                    </div>
                                );
                            }) : <div className="empty-orders">Заказов пока не найдено</div>}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default AccountPage;