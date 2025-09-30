/**
 * Test Data Constants
 * Centralized test data to improve consistency and maintainability
 */

export const TEST_DATA = {
  // Product Categories
  CATEGORIES: ['Phones', 'Laptops', 'Monitors'] as const,

  // Sample Products (for testing)
  PRODUCTS: {
    SAMSUNG_S6: {
      ID: '1',
      TITLE: 'Samsung galaxy s6',
      PRICE: '$360',
      CATEGORY: 'Phones'
    },
    NOKIA_LUMIA: {
      ID: '2', 
      TITLE: 'Nokia lumia 1520',
      PRICE: '$820',
      CATEGORY: 'Phones'
    },
    NEXUS_6: {
      ID: '3',
      TITLE: 'Nexus 6', 
      PRICE: '$650',
      CATEGORY: 'Phones'
    }
  },

  // User Data (for testing)
  USERS: {
    TEST_USER: {
      USERNAME: 'testuser123',
      PASSWORD: 'testpass123',
      EMAIL: 'test@example.com'
    },
    ADMIN_USER: {
      USERNAME: 'admin',
      PASSWORD: 'admin123'
    }
  },

  // Cart Test Data
  CART: {
    SAMPLE_ITEM: {
      PRODUCT_ID: '1',
      TITLE: 'Test Product',
      PRICE: '$100',
      IMAGE_URL: 'test.jpg',
      QUANTITY: 1
    }
  },

  // Contact Form Data
  CONTACT: {
    SAMPLE_MESSAGE: {
      EMAIL: 'test@example.com',
      NAME: 'Test User',
      MESSAGE: 'This is a test message for automation testing.'
    }
  },

  // Validation Patterns
  PATTERNS: {
    PRICE: /^\$\d+(\.\d{2})?$/,
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    ISO_DATE: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/
  },

  // Timeouts (in milliseconds)
  TIMEOUTS: {
    SHORT: 1000,
    MEDIUM: 5000,
    LONG: 10000,
    NAVIGATION: 30000
  }
} as const;
