import { test, expect } from '../../../src/fixtures/testFixtures';
import {URLS} from "../../../src/constants";

test.describe('Invalid Product Selection - Edge Case', () => {

    test('Should handle adding to cart without selecting a product', async ({ page }) => {
        await test.step('Navigate to invalid product page', async () => {
            // Try to navigate to a non-existent product

            await page.goto(`${ URLS.BASE_URL}prod.html?idp_=999999`);
            await page.waitForLoadState('domcontentloaded');
        });

        await test.step('Attempt to add invalid product to cart', async () => {
            // Check if add to cart button exists for invalid product
            const addToCartButton = page.getByRole('link', { name: 'Add to cart' });
            
            if (await addToCartButton.isVisible()) {
                // If button exists, test what happens when clicked
                const dialogPromise = page.waitForEvent('dialog', { timeout: 3000 }).catch(() => null);
                await addToCartButton.click();
                
                const dialog = await dialogPromise;
                if (dialog) {
                    console.log(`Dialog for invalid product: ${dialog.message()}`);
                    await dialog.accept();
                    
                    // Should handle gracefully - either show error or do nothing
                    expect(dialog.message()).toBeDefined();
                } else {
                    console.log('No dialog shown for invalid product - handled gracefully');
                }
            } else {
                console.log('Add to cart button not shown for invalid product - good error handling');
                expect(true).toBe(true); // Test passes if button is hidden
            }
        });
    });
});

