import { Link } from 'react-router-dom';
import { FiPhone, FiShoppingCart, FiUser } from 'react-icons/fi';
import './Header.css';

function Header() {
  // Проверяем, авторизован ли пользователь (есть ли ID в хранилище)
  const userId = localStorage.getItem('userId');

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/">
          <img src="/logo.png" alt="Логотип" className="logo" />
        </Link>
      </div>

      <div className="header-right">
        <div className="header-top">
          <span className="phone">
            <FiPhone style={{ marginRight: '5px' }} />
            +7 (999) 999-99-99
          </span>

          <div className="buttons">
            <Link to="/cart" className="btn-header">
              <FiShoppingCart size={18} />
            </Link>

            {/* Если userId нет, отправляем на /login, если есть — на /account */}
            <Link to={userId ? "/account" : "/login"} className="btn-header">
              <FiUser size={18} style={{ marginRight: '5px' }} />
              Личный кабинет
            </Link>
          </div>
        </div>

        {/* Нижний ряд: навигация */}
        <nav className="header-bottom">
          <Link to="/catalog">Каталог</Link>
          
          {/* ИЗМЕНЕНО: Ссылка теперь ведет на главную к якорю #delivery */}
          <Link to="/#delivery">Доставка</Link>
          
          <Link to="/about">О компании</Link>
          <Link to="/pickup">Пункты приема</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;