import axios from 'axios';

const API_URL = 'http://localhost:5007/api/ServiceType';

export const getServiceTypes = () => {
  return axios.get(API_URL);
};