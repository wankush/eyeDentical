import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Change to your API URL

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Services API
export const servicesAPI = {
    getAllServices: () => api.get('/services'),
    getServiceById: (id) => api.get(`/services/${id}`),
};

// Orders API
export const ordersAPI = {
    createOrder: (orderData) => api.post('/order', orderData),
    getOrder: (orderId) => api.get(`/orders/${orderId}`),
    trackOrder: (orderId) => api.get(`/track/${orderId}`),
};

// Gallery API
export const galleryAPI = {
    getAllImages: () => api.get('/gallery'),
    getServiceImages: (serviceId) => api.get(`/gallery/service/${serviceId}`),
};

// Interceptors for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export default api;
