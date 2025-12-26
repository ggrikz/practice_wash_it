import axios from 'axios';

const API_URL = 'http://localhost:5007/api/User';

export const getUsers = () => {
  return axios.get(API_URL);
};

export const createUser = (user) => {
  return axios.post(API_URL, user);
};