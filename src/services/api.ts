import axios from 'axios';

// 使用相对路径，让 Vite 代理处理
const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cart相关接口
export const cartApi = {
  getCart: () => api.get('/cart'),
  updateCart: (data: any) => api.put('/cart', data),
  deleteCart: () => api.delete('/cart'),
  addItem: (itemId: string) => api.post(`/cart/${itemId}`),
  removeItem: (itemId: string) => api.delete(`/cart/${itemId}`),
  updateItemQuantity: (itemId: string, quantity: number) => 
    api.get(`/cart/${itemId}`, { params: { quantity } }),
};

// Catalog相关接口
export const catalogApi = {
  getCategories: () => api.get('/viewCategory'),
  getProductsByCategory: (categoryId: string) => 
    api.get(`/viewCategory/${categoryId}`),
  getProductList: (categoryId: string) => 
    api.get(`/viewCategory/${categoryId}/viewProduct`),
  getItemsByProduct: (productId: string) => 
    api.get(`/viewProduct/${productId}`),
  getItemList: (productId: string) => 
    api.get(`/viewProduct/${productId}/viewItem`),
  getItem: (itemId: string) => 
    api.get(`/viewItem/${itemId}`),
  searchProducts: (keyword: string) => 
    api.get(`/search/${keyword}`),
};

// Order相关接口
export const orderApi = {
  createOrder: (data: any) => api.post('/orders', data),
  getUserOrders: () => api.get('/orders'),
  getOrder: (orderId: string) => api.get(`/orders/${orderId}`),
};

export const getCategories = async () => {
  const response = await api.get('/viewCategory'); // 确保使用相对路径
  return response.data;
}; 