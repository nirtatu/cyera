import { test, expect } from '../../src/fixtures/testFixtures';
import { Product } from '../../src/interfaces/IProduct';
import { validateProductConsistency } from '../helpers/productValidation';

test.describe('Product Details Navigation', () => {
    test('Should verify product details consistency between catalog and details pages', async ({productCatalogPage, productDetailsPage, page}) => {

        let actualDetailsProduct: {
            name: string | null;
            price: string | null;
            description: string | null;
            imageSrc: string | null;
        };

        const randomIndex = await test.step('Select random product', async () => {
            const index = await productCatalogPage.selectRandomProduct();
            expect(index, 'Random product index should be valid').toBeGreaterThanOrEqual(0);
            return index;
        });

        const savedProduct: Product = await test.step('Capture catalog page details', async () => {
            return await productCatalogPage.captureProductDetails(randomIndex);
        });

        await test.step('Navigate to product details', async () => {
            await productCatalogPage.navigateToProductDetails(randomIndex, page);
        });

        actualDetailsProduct = await test.step('Capture details page info', async () => {
            return await productDetailsPage.captureProductDetails();
        });

        await test.step('Validate data consistency', async () => {
            validateProductConsistency(savedProduct, actualDetailsProduct);
        });
    });
});
