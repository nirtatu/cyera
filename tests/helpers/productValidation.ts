import { expect } from "@playwright/test";
import { Product } from "../../src/interfaces/IProduct";
import { ProductCatalogPage } from "../../src/poms/ProductCatalogPage";
import { TEST_DATA } from "../../src/constants";

/**
 * Validates that a product has all required fields (name, price, and image)
 * @param product - The product object to validate
 * @throws AssertionError if any validation fails
 */
export const validateProduct = (product: Product): void => {
    // Check title
    expect(product.title.trim(), `Product should have a title`).toBeTruthy();

    // Check price
    expect(product.price.trim(), `Product "${product.title}" should have a price`).toBeTruthy();
    // Validate price format (should contain $ and numbers)
    expect(isValidPriceFormat(product.price), `Product "${product.title}" price should be in valid format with currency`).toBeTruthy();
    
    // Check image
    expect(product.imageUrl, `Product "${product.title}" should have an image URL`).toBeTruthy();
    expect(isValidImageUrl(product.imageUrl as string), `Product "${product.title}" should have valid image URL format`).toBeTruthy();
    
    // Check description
    if (product.description) {
        expect(product.description.trim(), `Product "${product.title}" description should not be empty if present`).toBeTruthy();
    }
    
    console.log(`Product: "${product.title}" - ${product.price} - Image: ${product.imageUrl ? 'Present' : 'Missing'}`);
};

/**
 * Validates an array of products
 * @param products - Array of products to validate
 */
export const validateAllProducts = (products: Product[]): void => {
    products.forEach(validateProduct);
};

/**
 * Validates that a product has a valid price format
 * @param price - The price string to validate
 * @returns boolean indicating if price is valid
 */
export const isValidPriceFormat = (price: string): boolean => {
    return TEST_DATA.PATTERNS.PRICE.test(price);
};

/**
 * Validates that an image URL has a valid format
 * @param imageUrl - The image URL to validate
 * @returns boolean indicating if image URL is valid
 */
export const isValidImageUrl = (imageUrl: string): boolean => {
    return /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(imageUrl);
};

/**
 * Validates that all product elements are visible on the page
 * @param productCatalogPage - The ProductCatalogPage page object
 * @param productCount - Expected number of products
 */
export const validateProductVisibility = async (productCatalogPage: ProductCatalogPage, productCount: number): Promise<void> => {
    // Verify counts
    await expect(productCatalogPage.productTitles).toHaveCount(productCount);
    await expect(productCatalogPage.productPrices).toHaveCount(productCount);
    await expect(productCatalogPage.productImages).toHaveCount(productCount);
    
    // Verify all elements are visible
    const titles = await productCatalogPage.productTitles.all();
    const prices = await productCatalogPage.productPrices.all();
    const images = await productCatalogPage.productImages.all();

    await Promise.all([
        ...titles.map(title => expect(title).toBeVisible()),
        ...prices.map(price => expect(price).toBeVisible()),
        ...images.map(image => expect(image).toBeVisible())
    ]);
};

/**
 * Product catalog validation - validates both data and visual
 * @param productCatalogPage - The ProductCatalogPage page object
 * @param productCount - Expected number of products
 */
export const validateProductCatalog = async (productCatalogPage: ProductCatalogPage, productCount: number): Promise<void> => {
    // Get all product data
    const products = await productCatalogPage.getAllProducts();
    expect(products).toHaveLength(productCount);
    
    // Validate product data
    validateAllProducts(products);
    
    // Validate product visual
    await validateProductVisibility(productCatalogPage, productCount);
};


/**
 * Validates product consistency between home page and details page
 * @param homeProduct - Product data from home page
 * @param detailsProduct - Product data from details page
 */
export const validateProductConsistency = (
    homeProduct: Product, 
    detailsProduct: {
        name: string | null;
        price: string | null;
        description: string | null;
        imageSrc: string | null;
    }
): void => {
    // Name comparison
    expect(detailsProduct.name, 'Product name should exist').toBeTruthy();
    expect(detailsProduct.name?.trim(), 'Product name should match').toBe(homeProduct.title.trim());

    // Price comparison (base price only)
    expect(detailsProduct.price, 'Product price should exist').toBeTruthy();
    const [savedBasePrice] = homeProduct.price.split(' ');
    const [actualBasePrice] = detailsProduct.price!.split(' ');
    expect(actualBasePrice, 'Product price should match').toBe(savedBasePrice);

    // Description comparison
    expect(detailsProduct.description, 'Product description should exist').toBeTruthy();
    expect(detailsProduct.description!.trim(), 'Product description should match')
        .toBe(homeProduct.description.trim());

    // Image URL validation
    expect(detailsProduct.imageSrc, 'Details page image should exist').toBeTruthy();
    expect(homeProduct.imageUrl, 'Home page image should exist').toBeTruthy();

    console.log(`All product details match for "${homeProduct.title}"`);
};
