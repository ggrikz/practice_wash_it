import React, { useState } from 'react';
import { createUser } from '../services/orderService';
import { useNavigate } from 'react-router-dom';
import './RegisterPage.css';

function RegisterPage() {
    const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createUser(formData);
            alert("Успех!");
            navigate('/login');
        } catch (err) { alert("Ошибка регистрации."); }
    };

    return (
        <div className="reg-wrapper">
            <div className="reg-container">
                <h2>Регистрация</h2>
                <form onSubmit={handleSubmit}>
                    <div className="reg-grid">
                        <div className="field">
                            <label>ФИО</label>
                            <input type="text" required onChange={e => setFormData({...formData, full_name: e.target.value})} />
                        </div>
                        <div className="field">
                            <label>Email</label>
                            <input type="email" required onChange={e => setFormData({...formData, email: e.target.value})} />
                        </div>
                        <div className="field">
                            <label>Телефон</label>
                            <input type="tel" required onChange={e => setFormData({...formData, phone: e.target.value})} />
                        </div>
                        <div className="field">
                            <label>Пароль</label>
                            <input type="password" required onChange={e => setFormData({...formData, password: e.target.value})} />
                        </div>
                    </div>
                    <button type="submit" className="reg-submit">Создать аккаунт</button>
                    <p className="login-link">Уже есть аккаунт? <span onClick={() => navigate('/login')}>Войти</span></p>
                </form>
            </div>
        </div>
    );
}

export default RegisterPage;