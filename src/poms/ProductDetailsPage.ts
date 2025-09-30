import { Page, Locator, expect } from '@playwright/test';

export class ProductDetailsPage {
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productDescription: Locator;
    readonly productImage: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productName = page.getByRole('heading', { level: 2 });
        this.productPrice = page.getByRole('heading', { level: 3 });
        this.productDescription = page.locator('#more-information').getByRole('paragraph');
        this.productImage = page.locator('#imgp').locator('img')
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' })

    }

    async getProductName(): Promise<string | null> {
        return await this.productName.textContent();
    }

    async getProductPrice(): Promise<string | null> {
        return await this.productPrice.textContent();
    }

    async getProductDescription(): Promise<string | null> {
        return await this.productDescription.textContent();
    }

    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    async addToCartWithConfirmation(): Promise<void> {
        const dialogPromise = this.page.waitForEvent('dialog');
        await this.addToCartButton.click();

        // Handle the confirmation dialog
        const dialog = await dialogPromise;
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();
    }

    async verifyProductDetails(expectedName?: string, expectedPrice?: string) {
        await expect(this.productName).toBeVisible();
        if (expectedName) {
            await expect(this.productName).toContainText(expectedName);
        }

        await expect(this.productPrice).toBeVisible();
        const priceText = await this.getProductPrice();
        expect(priceText).toMatch(/\$\d+/);
        if (expectedPrice) {
            expect(priceText).toContain(expectedPrice);
        }

        // Verify product description is displayed
        await expect(this.productDescription).toBeVisible();
        const description = await this.getProductDescription();
        expect(description).not.toBeNull()

        // Verify product image is displayed
        await expect(this.productImage).toBeVisible();
        const imageSrc = await this.productImage.getAttribute('src');
        expect(imageSrc).toBeTruthy();
    }

    async verifyAddToCartButton() {
        await expect(this.addToCartButton).toBeVisible();
        await expect(this.addToCartButton).toBeEnabled();
    }

    /**
     * Captures all product details from the product details page
     * @returns Object containing all product details from the page
     */
    async captureProductDetails(): Promise<{
        name: string | null;
        price: string | null;
        description: string | null;
        imageSrc: string | null;
    }> {
        const details = {
            name: await this.getProductName(),
            price: await this.getProductPrice(),
            description: await this.getProductDescription(),
            imageSrc: await this.productImage.getAttribute('src')
        };

        console.log('Actual product details from details page:', JSON.stringify({
            Name: details.name,
            Price: details.price,
            Description: details.description,
            'Image URL': details.imageSrc
        }, null, 2));

        return details;
    }
}
