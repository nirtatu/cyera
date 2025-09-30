/**
 * URL Constants
 * Centralized URLs and endpoints to avoid typos and improve maintainability
 */

export const URLS = {
  // Base URLs
  BASE_URL: 'https://www.demoblaze.com/',
  
  // Page URLs
  PAGES: {
    HOME: '/',
    CART: '/cart.html',
    PRODUCT_DETAILS: '/prod.html'
  },

  // API Endpoints (Mock Server)
  API: {
    BASE: 'http://localhost:3001',
    PRODUCTS: '/products',
    CART: '/cart',
    CATEGORIES: '/categories',
    USERS: '/users'
  },

  // Query Parameters
  PARAMS: {
    PRODUCT_ID: 'idp_'
  }
} as const;
