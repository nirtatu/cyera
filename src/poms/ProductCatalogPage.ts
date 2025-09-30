import { Page, Locator } from '@playwright/test';
import { Product } from '../interfaces/IProduct';
import { URLS } from '../constants';

/**
 * Product Catalog Page - Handles product browsing, filtering, and selection
 * This page represents the main product listing/catalog functionality
 */
export class ProductCatalogPage {
  readonly page: Page;

  readonly container: Locator;
  readonly productCards: Locator;
  readonly productTitles: Locator;
  readonly productPrices: Locator;
  readonly productImages: Locator;
  readonly productDescriptions: Locator;

  readonly categoriesHeader: Locator;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly monitorsCategory: Locator;

  readonly cartLink: Locator;

  readonly previousButton: Locator;
  readonly nextButton: Locator;

  constructor(page: Page, containerSelector: string = '[id="tbodyid"]') {
    this.page = page;
    
    this.container = page.locator(containerSelector);
    this.productCards = this.container.locator('.card').filter({has: page.locator('.card-title')});
    this.productTitles = this.container.getByRole('heading', {level: 4}).getByRole('link');
    this.productPrices = this.container.getByRole('heading', {level: 5});

    this.productImages = this.container.getByRole('link').locator('img');
    this.productDescriptions = this.container.locator('#article');

    this.categoriesHeader = page.getByRole('link', {name: 'CATEGORIES'});
    this.phonesCategory = page.getByRole('link', {name: 'Phones'});
    this.laptopsCategory = page.getByRole('link', {name: 'Laptops'});
    this.monitorsCategory = page.getByRole('link', {name: 'Monitors'});

    this.previousButton = page.getByRole('button', {name: 'Previous'});
    this.nextButton = page.getByRole('button', {name: 'Next'});

    this.cartLink = page.getByRole('link', { name: 'Cart' });
  }

  /**
   * Navigate to the product catalog page (main page)
   */
  async navigate(): Promise<void> {
    await this.page.goto(URLS.PAGES.HOME);
    await this.waitForVisibility();
  }

  /**
   * Filter products by category
   * @param category - The category to filter by ('Phones', 'Laptops', 'Monitors')
   */
  async filterByCategory(category: string): Promise<void> {
    switch (category) {
      case 'Phones':
        await this.phonesCategory.click();
        break;
      case 'Monitors':
        await this.monitorsCategory.click();
        break;
      case 'Laptops':
        await this.laptopsCategory.click();
        break;
      default:
        throw new Error(`Unknown category: ${category}. Valid categories: Phones, Laptops, Monitors`);
    }
    
    // Wait for products to load after filtering
    await this.waitForVisibility();
  }

  /**
   * Get the total number of products currently displayed
   */
  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Click on a product by its index in the grid
   */
  async clickProductByIndex(index: number): Promise<void> {
    await this.productTitles.nth(index).click();
  }

  /**
   * Get product title by index
   */
  async getProductTitle(index: number): Promise<string> {
    const title = await this.productTitles.nth(index).textContent() || '';
    return title.trim();
  }

  /**
   * Get product price by index
   */
  async getProductPrice(index: number): Promise<string> {
    const price = await this.productPrices.nth(index).textContent() || '';
    return price.trim();
  }

  /**
   * Get product description by index
   */
  async getProductDescription(index: number): Promise<string> {
    const description = await this.productDescriptions.nth(index).textContent() || '';
    return description.trim();
  }

  /**
   * Get product image URL by index
   */
  async getProductImageUrl(index: number): Promise<string> {
    return await this.productImages.nth(index).getAttribute('src') || '';
  }

  /**
   * Get complete product data by index
   */
  async getProduct(index: number): Promise<Product> {
    return {
      title: await this.getProductTitle(index),
      price: await this.getProductPrice(index),
      description: await this.getProductDescription(index),
      imageUrl: await this.getProductImageUrl(index)
    };
  }

  /**
   * Get all products currently displayed
   */
  async getAllProducts(): Promise<Product[]> {
    const count = await this.getProductCount();
    const products: Product[] = [];
    
    for (let i = 0; i < count; i++) {
      products.push(await this.getProduct(i));
    }
    
    return products;
  }

  /**
   * Find product index by title
   */
  async findProductByTitle(title: string): Promise<number | null> {
    const allTitles = await this.productTitles.allTextContents();
    const index = allTitles.findIndex(titleText => titleText === title);
    return index !== -1 ? index : null;
  }

  /**
   * Click on a product by its title
   */
  async clickProductByTitle(title: string): Promise<boolean> {
    const index = await this.findProductByTitle(title);
    if (index !== null) {
      await this.clickProductByIndex(index);
      return true;
    }
    return false;
  }

  /**
   * Check if product grid is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.container.isVisible();
  }

  /**
   * Wait for product grid to be visible
   */
  async waitForVisibility(): Promise<void> {
    await this.container.waitFor({state: 'visible'});
  }

  /**
   * Get products within a price range
   */
  async getProductsInPriceRange(minPrice: number, maxPrice: number): Promise<Product[]> {
    const allProducts = await this.getAllProducts();
    return allProducts.filter(product => {
      const price = parseFloat(product.price.replace(/[^0-9.]/g, ''));
      return price >= minPrice && price <= maxPrice;
    });
  }

  /**
   * Find and return a product by its name
   */
  async getProductByName(productName: string): Promise<Product | null> {
    const productIndex = await this.findProductByTitle(productName);
    if (productIndex !== null) {
      return await this.getProduct(productIndex);
    }
    return null;
  }

  /**
   * Navigate to previous page of products
   */
  async goToPreviousPage(): Promise<void> {
    await this.previousButton.click();
    await this.waitForVisibility();
  }

  /**
   * Navigate to next page of products
   */
  async goToNextPage(): Promise<void> {
    await this.nextButton.click();
    await this.waitForVisibility();
  }

  /**
   * Selects a random product from the available products
   * @returns The index of the randomly selected product
   */
  async selectRandomProduct(): Promise<number> {
    const productCount = await this.getProductCount();
    if (productCount === 0) {
      throw new Error('No products available for selection');
    }
    
    const randomIndex = Math.floor(Math.random() * productCount);
    console.log(`Found ${productCount} products, randomly selected index: ${randomIndex}`);
    return randomIndex;
  }

  /**
   * Captures product details from the catalog page by index
   * @param index - The index of the product to capture
   * @returns The product details
   */
  async captureProductDetails(index: number): Promise<Product> {
    const product = await this.getProduct(index);
    console.log('Saved product details from catalog page:', JSON.stringify({
      Name: product.title,
      Price: product.price,
      Description: product.description,
      'Image URL': product.imageUrl
    }, null, 2));
    return product;
  }

  /**
   * Navigates to product details page by index
   * @param index - The index of the product to navigate to
   * @param page - The Playwright page object for navigation verification
   */
  async navigateToProductDetails(index: number, page: any): Promise<void> {
    await this.clickProductByIndex(index);
    await page.waitForLoadState('domcontentloaded');
    
    const expectedUrl = `prod.html?idp_=${index + 1}`;
    if (!page.url().includes(expectedUrl)) {
      throw new Error(`Navigation failed. Expected URL to contain "${expectedUrl}", but got "${page.url()}"`);
    }
    
    console.log(`Successfully navigated to product details: ${page.url()}`);
  }

  /**
   * Navigate to cart page
   */
  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }
}
