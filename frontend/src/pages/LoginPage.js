import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../services/orderService';
import './LoginPage.css';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await getUsers();
            const user = res.data.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('userId', user.id);
                navigate('/account');
                window.location.reload(); 
            } else {
                alert("Неверный email или пароль");
            }
        } catch (err) {
            alert("Ошибка сервера. Проверьте подключение.");
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-card">
                <div className="login-left">
                    <h2>С возвращением!</h2>
                    <p>Войдите, чтобы посмотреть статус заявки!</p>
                </div>
                <div className="login-right">
                    <form onSubmit={handleLogin} className="login-form">
                        <div className="input-box">
                            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
                            <span>Email</span>
                        </div>
                        <div className="input-box">
                            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
                            <span>Пароль</span>
                        </div>
                        <button type="submit" className="login-btn">Войти</button>
                        <p className="reg-text">
                            Нет аккаунта? <span onClick={() => navigate('/register')}>Создать</span>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;