export const API_BASE_URL = "https://fakestoreapi.com";

export const API_ENDPOINTS = {
  PRODUCTS: `${API_BASE_URL}/products`,
  PRODUCT_DETAIL: (id) => `${API_BASE_URL}/products/${id}`,
  CATEGORIES: `${API_BASE_URL}/products/categories`,
  PRODUCTS_BY_CATEGORY: (category) => `${API_BASE_URL}/products/category/${category}`,
  USERS: `${API_BASE_URL}/users`,
  USER_DETAIL: (id) => `${API_BASE_URL}/users/${id}`,
  CARTS: `${API_BASE_URL}/carts`,
  CART_DETAIL: (id) => `${API_BASE_URL}/carts/${id}`,
  AUTH_LOGIN: `${API_BASE_URL}/auth/login`, // POST
};
