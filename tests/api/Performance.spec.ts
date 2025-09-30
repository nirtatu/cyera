/**
 * Performance Test
 * Basic performance test scenario for API endpoints
 */
import { test, expect } from '../../src/fixtures/mockServerFixture';

test.describe('Performance Test', () => {

    test('Should respond within acceptable time limits', async ({ request, mockServer }) => {
        await test.step('Test GET /products performance', async () => {
            const startTime = Date.now();
            const response = await request.get(`${mockServer.baseUrl}/products`);
            const endTime = Date.now();
            
            const responseTime = endTime - startTime;
            
            expect(response.status()).toBe(200);
            expect(responseTime).toBeLessThan(2000); // Should respond within 2 seconds
            
            console.log(`Products endpoint response time: ${responseTime}ms`);
        });

        await test.step('Test POST /cart performance', async () => {
            const cartItem = {
                productId: '1',
                title: 'Performance Test Product',
                price: '$100',
                quantity: 1
            };
            
            const startTime = Date.now();
            const response = await request.post(`${mockServer.baseUrl}/cart`, {
                data: cartItem
            });
            const endTime = Date.now();
            
            const responseTime = endTime - startTime;
            
            expect(response.status()).toBe(201);
            expect(responseTime).toBeLessThan(2000); // Should respond within 2 seconds
            
            console.log(`Add to cart response time: ${responseTime}ms`);
        });
    });

    test('Should handle multiple concurrent requests', async ({ request, mockServer }) => {
        const concurrentRequests = 10;
        const promises: Promise<any>[] = [];
        
        const startTime = Date.now();
        
        // Create 10 concurrent requests
        for (let i = 0; i < concurrentRequests; i++) {
            promises.push(request.get(`${mockServer.baseUrl}/products`));
        }
        
        const responses = await Promise.all(promises);
        const endTime = Date.now();
        
        const totalTime = endTime - startTime;
        const averageTime = totalTime / concurrentRequests;
        
        // All requests should succeed
        responses.forEach(response => {
            expect(response.status()).toBe(200);
        });
        
        // Should handle concurrent requests reasonably well
        expect(averageTime).toBeLessThan(3000); // Average under 3 seconds
        
        console.log(`${concurrentRequests} concurrent requests completed in ${totalTime}ms`);
        console.log(`Average response time: ${averageTime}ms`);
    });
});
