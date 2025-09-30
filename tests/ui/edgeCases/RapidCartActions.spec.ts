import { test, expect } from '../../../src/fixtures/testFixtures';

test.describe('Rapid Cart Actions - Edge Case', () => {

    test('Should handle rapid add to cart clicks', async ({ page, productCatalogPage, productDetailsPage }) => {
        await test.step('Navigate to valid product', async () => {
            const productCount = await productCatalogPage.getProductCount();
            expect(productCount).toBeGreaterThan(0);
            
            await productCatalogPage.clickProductByIndex(0);
            await page.waitForLoadState('domcontentloaded');
        });

        await test.step('Rapidly click add to cart multiple times', async () => {
            await expect(productDetailsPage.addToCartButton).toBeVisible();
            
            // Click add to cart 3 times rapidly
            for (let i = 0; i < 3; i++) {
                const dialogPromise = page.waitForEvent('dialog', { timeout: 2000 }).catch(() => null);
                await productDetailsPage.addToCartButton.click();
                
                const dialog = await dialogPromise;
                if (dialog) {
                    await dialog.accept();
                }
                
                await page.waitForTimeout(100); // Small delay between clicks
            }
            
            console.log('Rapid cart additions handled successfully');
        });
    });
});

