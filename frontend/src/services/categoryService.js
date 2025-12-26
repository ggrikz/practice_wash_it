import axios from 'axios';

const API_URL = 'http://localhost:5007/api/Category';

export const getCategories = () => {
  return axios.get(API_URL);
};