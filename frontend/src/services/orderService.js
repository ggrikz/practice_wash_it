import axios from 'axios';

const API_BASE = 'http://localhost:5007/api';

// ЗАКАЗЫ
export const getOrders = () => axios.get(`${API_BASE}/Order`);
export const createOrder = (orderData) => axios.post(`${API_BASE}/Order`, orderData);

// ПОЗИЦИИ ЗАКАЗА
export const getOrderItems = () => axios.get(`${API_BASE}/OrderItem`);
export const createOrderItem = (orderItemData) => axios.post(`${API_BASE}/OrderItem`, orderItemData);

// СТАТУСЫ
export const getOrderStatuses = () => axios.get(`${API_BASE}/OrderStatus`);

// ПОЛЬЗОВАТЕЛИ
export const getUsers = () => axios.get(`${API_BASE}/User`);
export const createUser = (userData) => axios.post(`${API_BASE}/User`, userData);

// АДРЕСА
export const getAddresses = () => axios.get(`${API_BASE}/Address`);
export const createAddress = (addrData) => axios.post(`${API_BASE}/Address`, addrData);

export const getItems = () => axios.get(`${API_BASE}/Item`);