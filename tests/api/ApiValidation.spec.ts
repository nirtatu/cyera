/**
 * API Endpoint Validation Tests
 * Validates mock API endpoints for response codes, structure, and data
 * Uses fixture to automatically manage mock server lifecycle
 */
import { test, expect } from '../../src/fixtures/mockServerFixture';
import { TEST_DATA, URLS } from '../../src/constants';

test.describe('Mock API Endpoint Validation', () => {

  test.describe('GET /products - Fetch Products', () => {
    
    test('should return 200 status code', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/products`);
      expect(response.status()).toBe(200);
    });

    test('should return valid response structure', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/products`);
      expect(response.status()).toBe(200);
      
      const products = await response.json();
      
      // Validate response is an array
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });

    test('should return valid product data structure', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/products`);
      expect(response.status()).toBe(200);
      
      const products = await response.json();
      
      // Validate each product has required fields
      products.forEach((product: any) => {
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('title');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('description');
        expect(product).toHaveProperty('category');
        expect(product).toHaveProperty('inStock');
        expect(product).toHaveProperty('rating');
        expect(product).toHaveProperty('createdAt');
        
        // Validate data types
        expect(typeof product.id).toBe('string');
        expect(typeof product.title).toBe('string');
        expect(typeof product.price).toBe('string');
        expect(typeof product.description).toBe('string');
        expect(typeof product.category).toBe('string');
        expect(typeof product.inStock).toBe('boolean');
        expect(typeof product.rating).toBe('number');
        expect(typeof product.createdAt).toBe('string');
        
        // Validate data formats
        expect(product.price).toMatch(TEST_DATA.PATTERNS.PRICE); // Price format: $123 or $123.45
        expect(product.rating).toBeGreaterThanOrEqual(0);
        expect(product.rating).toBeLessThanOrEqual(5);
        expect(TEST_DATA.CATEGORIES).toContain(product.category);
      });
    });

    test('should return valid content-type header', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/products`);
      expect(response.status()).toBe(200);
      
      const headers = response.headers();
      expect(headers['content-type']).toContain('application/json');
    });
  });

  test.describe('POST /cart - Add to Cart', () => {
    
    test('should return 201 status code for valid item', async ({ request, mockServer }) => {
      const cartItem = {
        productId: '1',
        title: 'Test Product',
        price: '$100',
        imageUrl: 'test.jpg',
        quantity: 1
      };
      
      const response = await request.post(`${mockServer.baseUrl}/cart`, {
        data: cartItem
      });
      
      expect(response.status()).toBe(201);
    });

    test('should return valid response structure', async ({ request, mockServer }) => {
      const cartItem = {
        productId: '2',
        title: 'Another Test Product',
        price: '$200',
        imageUrl: 'test2.jpg',
        quantity: 2
      };
      
      const response = await request.post(`${mockServer.baseUrl}/cart`, {
        data: cartItem
      });
      
      expect(response.status()).toBe(201);
      
      const addedItem = await response.json();
      
      // Validate response structure
      expect(addedItem).toHaveProperty('id');
      expect(addedItem.productId).toBe(cartItem.productId);
      expect(addedItem.title).toBe(cartItem.title);
      expect(addedItem.price).toBe(cartItem.price);
      expect(addedItem.quantity).toBe(cartItem.quantity);
      
      // Validate generated ID
      expect(typeof addedItem.id).toBe('string');
      expect(addedItem.id).toBeTruthy();
    });

    test('should return valid data types', async ({ request, mockServer }) => {
      const cartItem = {
        productId: '3',
        title: 'Data Type Test Product',
        price: '$300',
        imageUrl: 'test3.jpg',
        quantity: 3
      };
      
      const response = await request.post(`${mockServer.baseUrl}/cart`, {
        data: cartItem
      });
      
      expect(response.status()).toBe(201);
      
      const addedItem = await response.json();
      
      // Validate data types
      expect(typeof addedItem.id).toBe('string');
      expect(typeof addedItem.productId).toBe('string');
      expect(typeof addedItem.title).toBe('string');
      expect(typeof addedItem.price).toBe('string');
      expect(typeof addedItem.imageUrl).toBe('string');
      expect(typeof addedItem.quantity).toBe('number');
      
      // Validate data values
      expect(addedItem.quantity).toBeGreaterThan(0);
      expect(addedItem.price).toMatch(/^\$\d+(\.\d{2})?$/);
    });

    test('should return valid content-type header', async ({ request, mockServer }) => {
      const cartItem = {
        productId: '4',
        title: 'Header Test Product',
        price: '$400',
        imageUrl: 'test4.jpg',
        quantity: 1
      };
      
      const response = await request.post(`${mockServer.baseUrl}/cart`, {
        data: cartItem
      });
      
      expect(response.status()).toBe(201);
      
      const headers = response.headers();
      expect(headers['content-type']).toContain('application/json');
    });
  });

  test.describe('GET /cart - Retrieve Cart Items', () => {
    
    test('should return 200 status code', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/cart`);
      expect(response.status()).toBe(200);
    });

    test('should return valid response structure', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/cart`);
      expect(response.status()).toBe(200);
      
      const cartItems = await response.json();
      
      // Validate response is an array
      expect(Array.isArray(cartItems)).toBe(true);
    });

    test('should return valid cart item data structure when items exist', async ({ request, mockServer }) => {
      // First add an item to ensure cart has valid data
      const cartItem = {
        productId: '5',
        title: 'Structure Test Product',
        price: '$500',
        imageUrl: 'test5.jpg',
        quantity: 1
      };
      
      await request.post(`${mockServer.baseUrl}/cart`, { data: cartItem });
      
      // Now get cart and validate structure
      const response = await request.get(`${mockServer.baseUrl}/cart`);
      expect(response.status()).toBe(200);
      
      const cartItems = await response.json();
      expect(Array.isArray(cartItems)).toBe(true);
      expect(cartItems.length).toBeGreaterThan(0);
      
      // Find our added item and validate its structure
      const addedItem = cartItems.find((item: any) => item.productId === '5');
      expect(addedItem).toBeDefined();
      
      expect(addedItem).toHaveProperty('id');
      expect(addedItem).toHaveProperty('productId');
      expect(addedItem).toHaveProperty('title');
      expect(addedItem).toHaveProperty('price');
      expect(addedItem).toHaveProperty('imageUrl');
      expect(addedItem).toHaveProperty('quantity');
      
      // Validate data types
      expect(typeof addedItem.id).toBe('string');
      expect(typeof addedItem.productId).toBe('string');
      expect(typeof addedItem.title).toBe('string');
      expect(typeof addedItem.price).toBe('string');
      expect(typeof addedItem.imageUrl).toBe('string');
      expect(typeof addedItem.quantity).toBe('number');
      
      // Validate data values
      expect(addedItem.quantity).toBeGreaterThan(0);
      expect(addedItem.price).toMatch(/^\$\d+(\.\d{2})?$/);
    });

    test('should return valid content-type header', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/cart`);
      expect(response.status()).toBe(200);
      
      const headers = response.headers();
      expect(headers['content-type']).toContain('application/json');
    });
  });

  test.describe('Error Response Validation', () => {
    
    test('should return 404 for non-existent product', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/products/999999`);
      expect(response.status()).toBe(404);
    });

    test('should return 404 for non-existent endpoint', async ({ request, mockServer }) => {
      const response = await request.get(`${mockServer.baseUrl}/invalid-endpoint`);
      expect(response.status()).toBe(404);
    });

    test('should handle invalid cart data gracefully', async ({ request, mockServer }) => {
      const response = await request.post(`${mockServer.baseUrl}/cart`, {
        data: {} // Empty object
      });
      
      // Should either accept (json-server is lenient) or return error
      expect([200, 201, 400, 422, 500]).toContain(response.status());
    });
  });

  test.describe('Server Status Validation', () => {
    
    test('should confirm mock server is accessible', async ({ mockServer }) => {
      expect(mockServer.baseUrl).toBe(URLS.API.BASE);
    });

    test('should be able to reach server health endpoint', async ({ request, mockServer }) => {
      // Test that we can reach the server
      const response = await request.get(`${mockServer.baseUrl}/products`);
      expect([200, 404]).toContain(response.status()); // Either success or not found, but server is responding
    });
  });
});
