import { test, expect } from "../../src/fixtures/testFixtures";

test.describe('Add to Cart Functionality', () => {

    test('Should handle Add to Cart with random product selection', async ({ productCatalogPage, productDetailsPage, page }) => {
        let randomProduct: any;
        let randomIndex: number;

        await test.step('Select random product for cart addition', async () => {
            const productCount = await productCatalogPage.getProductCount();
            expect(productCount, 'Products should be loaded').toBeGreaterThan(0);
            
            randomIndex = Math.floor(Math.random() * productCount);
            randomProduct = await productCatalogPage.getProduct(randomIndex);
            
            console.log(`Randomly selected product: "${randomProduct.title}" - ${randomProduct.price}`);
        });

        await test.step('Navigate to random product details', async () => {
            await productCatalogPage.clickProductByIndex(randomIndex);
            await page.waitForLoadState('domcontentloaded');
            
            expect(page.url()).toContain('prod.html?idp_=');
            expect(page.url()).toContain(`idp_=${randomIndex + 1}`);
        });

        await test.step('Add random product to cart with confirmation', async () => {
            // Verify button functionality
            await expect(productDetailsPage.addToCartButton).toBeVisible();
            await expect(productDetailsPage.addToCartButton).toBeEnabled();

            // Handle add to cart with dialog
            const dialogPromise = page.waitForEvent('dialog');
            await productDetailsPage.addToCartButton.click();

            const dialog = await dialogPromise;
            expect(dialog.message().toLowerCase()).toContain('product added');
            expect(dialog.type()).toBe('alert');
            await dialog.accept();

            console.log(`Product "${randomProduct.title}" added to cart successfully`);
        });
    });
});
