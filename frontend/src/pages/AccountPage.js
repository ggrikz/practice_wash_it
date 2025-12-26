import React, { useState, useEffect } from 'react';
import { getUsers, getOrders, getAddresses, getOrderStatuses } from '../services/orderService';
import { FiUser, FiMapPin, FiPackage, FiLogOut, FiPlus } from 'react-icons/fi';
import './AccountPage.css';

function AccountPage() {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [statuses, setStatuses] = useState([]);
    
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [uRes, oRes, aRes, sRes] = await Promise.all([
                    getUsers(),
                    getOrders(),
                    getAddresses(),
                    getOrderStatuses()
                ]);

                const currentUser = uRes.data.find(u => u.id === Number(userId));
                setUser(currentUser);
                setOrders(oRes.data.filter(o => o.id_user === Number(userId)));
                setAddresses(aRes.data.filter(a => a.id_user === Number(userId)));
                setStatuses(sRes.data);
            } catch (err) {
                console.error("Ошибка загрузки профиля", err);
            }
        };
        if(userId) fetchData();
    }, [userId]);

    const getStatusName = (id) => {
        const st = statuses.find(s => s.id === id);
        return st ? st.name : "Загрузка...";
    };

    const handleLogout = () => {
        localStorage.removeItem('userId');
        window.location.href = '/login';
    };

    if (!user) return <div className="account-page">Загрузка...</div>;

    return (
        <div className="account-page">
            <div className="account-header">
                <h2>Личный кабинет</h2>
                <button className="btn-logout" onClick={handleLogout}>
                    <FiLogOut /> Выйти
                </button>
            </div>

            <div className="account-grid">
                {/* ЛЕВАЯ КОЛОНКА */}
                <div className="sidebar-left">
                    {/* Блок данных */}
                    <div className="account-section">
                        <h3><FiUser /> Мои данные</h3>
                        <p><strong>{user.full_name}</strong></p>
                        <p>{user.email}</p>
                        <p>{user.phone}</p>
                    </div>

                    {/* Блок адресов */}
                    <div className="account-section">
                        <div className="section-header">
                            <h3><FiMapPin /> Мои адреса</h3>
                            <button className="btn-add-address" title="Добавить адрес"><FiPlus /></button>
                        </div>
                        <div className="address-list">
                            {addresses.length > 0 ? addresses.map(addr => (
                                <div key={addr.id} className="address-card">
                                    ул. {addr.street}, д. {addr.house}, кв. {addr.apartment}
                                </div>
                            )) : <p>Адреса не добавлены</p>}
                        </div>
                    </div>
                </div>

                {/* ПРАВАЯ КОЛОНКА - ЗАКАЗЫ */}
                <div className="account-section orders-container">
                    <h3><FiPackage /> История </h3>
                    <div className="orders-list">
                        {orders.length > 0 ? [...orders].reverse().map(order => (
                            <div key={order.id} className="order-row">
                                <div className="order-info">
                                    <span className="order-number">Зявка №{order.id}</span>
                                    <span className="order-date">Забор: {new Date(order.pickup_datetime).toLocaleDateString()}</span>
                                </div>
                                <div className={`status-badge status-${order.id_status}`}>
                                    {getStatusName(order.id_status)}
                                </div>
                            </div>
                        )) : <p>Заказов пока нет</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AccountPage;