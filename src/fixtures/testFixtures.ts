import { test as base, expect } from '@playwright/test';
import { ProductCatalogPage } from '../poms/ProductCatalogPage';
import { ProductDetailsPage } from '../poms/ProductDetailsPage';

type TestFixtures = {
  productCatalogPage: ProductCatalogPage;
  productDetailsPage: ProductDetailsPage;
};

export const test = base.extend<TestFixtures>({
  productCatalogPage: async ({ page }, use) => {
    const productCatalogPage = new ProductCatalogPage(page);
    await productCatalogPage.navigate();
    await use(productCatalogPage);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  },
});

export { expect } from '@playwright/test';
