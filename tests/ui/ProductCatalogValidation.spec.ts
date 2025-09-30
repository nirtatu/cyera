import {test, expect} from "../../src/fixtures/testFixtures";
import {validateProductCatalog} from "../helpers/productValidation";

test.describe('Product Catalog Validation', () => {

    test('Should display all products with correct details (name, price, and image)', async ({productCatalogPage}) => {
        const productCount = await test.step('Verify products are loaded on catalog page', async () => {
            const count = await productCatalogPage.getProductCount();
            expect(count, 'Products should be loaded on catalog page').toBeGreaterThan(0);

            console.log(`Product catalog loaded with ${count} products`);
            return count;
        });

        await test.step('Verify product cards are visible and properly rendered', async () => {
            await expect(productCatalogPage.productCards).toHaveCount(productCount);
            console.log(`All ${productCount} product cards are visible`);
        });
        
        await test.step('Validate product catalog data and visual elements', async () => {
            await validateProductCatalog(productCatalogPage, productCount);
            console.log(`All ${productCount} products validated successfully with name, price, and image`);
        });
    });
});