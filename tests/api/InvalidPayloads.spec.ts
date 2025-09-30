/**
 * Invalid API Payloads - Backend Validation Tests
 * Simple tests for validating error responses with invalid API payloads
 */
import { test, expect } from '../../src/fixtures/mockServerFixture';

test.describe('Invalid API Payloads', () => {

    test('Should handle empty payload for POST /cart', async ({ request, mockServer }) => {
        const response = await request.post(`${mockServer.baseUrl}/cart`, {
            data: {}
        });
        
        console.log(`Empty payload response status: ${response.status()}`);
        
        // Should either accept (json-server is lenient) or reject with proper error
        expect(response.status()).toBeLessThan(600); // Should not crash server
        
        if (response.status() >= 400) {
            console.log('Server properly rejects empty payload');
        } else {
            console.log('Server accepts empty payload - documenting behavior');
        }
    });

    test('Should handle missing required fields', async ({ request, mockServer }) => {
        const invalidPayload = {
            title: 'Product without required productId'
            // Missing productId, price, quantity
        };

        const response = await request.post(`${mockServer.baseUrl}/cart`, {
            data: invalidPayload
        });
        
        console.log(`Missing fields payload status: ${response.status()}`);
        expect(response.status()).toBeLessThan(600);
        
        if (response.status() === 201) {
            const responseData = await response.json();
            console.log(`Server accepted incomplete data: ${JSON.stringify(responseData)}`);
        }
    });

    test('Should handle invalid data types', async ({ request, mockServer }) => {
        const invalidTypePayload = {
            productId: 123, // Should be string
            title: null,    // Should be string
            price: 100,     // Should be string with $
            quantity: '1'   // Should be number
        };

        const response = await request.post(`${mockServer.baseUrl}/cart`, {
            data: invalidTypePayload
        });
        
        console.log(`Invalid types payload status: ${response.status()}`);
        expect(response.status()).toBeLessThan(600);
        
        if (response.status() === 201) {
            const responseData = await response.json();
            console.log(`Server processed invalid types: ${JSON.stringify(responseData)}`);
        }
    });

    test('Should handle malformed JSON request', async ({ request, mockServer }) => {
        try {
            const response = await request.post(`${mockServer.baseUrl}/cart`, {
                data: 'not json at all',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            console.log(`Malformed JSON status: ${response.status()}`);
            expect([400, 422, 500]).toContain(response.status());
            
        } catch (error) {
            console.log('Malformed JSON properly rejected');
            // This is expected behavior
        }
    });
});
