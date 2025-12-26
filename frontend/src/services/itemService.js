import axios from 'axios';

const API_URL = 'http://localhost:5007/api/Item';

export const getItems = () => {
  return axios.get(API_URL);
};