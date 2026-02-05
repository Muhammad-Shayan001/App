import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:6000/api/v1',
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => {
    // console.log('Response:', response);
    return response;
  },
  (error) => {
    console.error('API Error Object:', error);
    if (error.response) {
      console.error('API Error Response Data:', JSON.stringify(error.response.data, null, 2));
      console.error('API Error Status:', error.response.status);
    } else {
      console.error('API Error Message:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
