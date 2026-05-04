import axios from 'axios';

const BASE_URL = 'https://techeruditestaging.com/projects/plie-api/public/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export default apiClient;
