import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Импорт страниц
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import DeliveryPage from './pages/DeliveryPage';
import AboutPage from './pages/AboutPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import AccountPage from './pages/AccountPage';
import RegisterPage from './pages/RegisterPage';
import PickupPage from './pages/PickupPage';

// Импорт общих компонентов
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Шапка на всех страницах */}
        <Header />

        {/* Основной контент */}
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/pickup" element={<PickupPage />} />
          </Routes>
        </main>

        {/* Футер на всех страницах */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;