import { Page, Locator } from '@playwright/test';
import { CartItem } from '../interfaces/ICartItem';

export class CartPage {
    readonly page: Page;
    readonly tableBody: Locator;

    constructor(page: Page) {
        this.page = page;
        this.tableBody = page.getByRole('table').filter({has: this.page.locator('#tbodyid')});
    }

    // Get all cart rows
    private getCartRows(): Locator {
        return this.tableBody.getByRole('row');
    }

    // Private method to get row locator by name or index
    private getRowLocator(identifier: string | number): Locator {
        if (typeof identifier === 'string') {
            return this.getCartRows().filter({ has: this.page.getByRole('cell', { name: identifier }) });
        } else {
            return this.getCartRows().nth(identifier);
        }
    }

    // Private method to extract cart item data from a row
    private async extractCartItemFromRow(row: Locator): Promise<CartItem> {
        const cells = row.getByRole('cell');

        const image = cells.first().getByRole('img');
        const nameCell = cells.nth(1);
        const priceCell = cells.nth(2);

        const imageUrl = await image.getAttribute('src') || '';
        const name = await nameCell.textContent() || '';
        const price = await priceCell.textContent() || '';

        return {
            name: name.trim(),
            price: price.trim(),
            imageUrl
        };
    }

    // Unified method to get cart item by name or index
    async getCartItem(identifier: string | number): Promise<CartItem | null> {
        const row = this.getRowLocator(identifier);

        // For string identifiers, check if row exists
        if (typeof identifier === 'string' && await row.count() === 0) {
            return null;
        }

        return await this.extractCartItemFromRow(row);
    }

    // Get all cart items
    async getAllCartItems(): Promise<CartItem[]> {
        const count = await this.getCartItemCount();
        const items: CartItem[] = [];

        for (let i = 0; i < count; i++) {
            const item = await this.getCartItem(i);
            if (item) {
                items.push(item);
            }
        }

        return items;
    }

    // Get cart item count
    async getCartItemCount(): Promise<number> {
        return await this.getCartRows().count();
    }

    // Unified delete method by name or index
    async deleteItem(identifier: string | number): Promise<boolean> {
        const row = this.getRowLocator(identifier);

        // For string identifiers, check if row exists
        if (typeof identifier === 'string' && await row.count() === 0) {
            return false;
        }

        const deleteButton = row.getByRole('link', { name: 'Delete' });
        await deleteButton.click();
        return true;
    }

    // Check if product exists in cart
    async hasProduct(productName: string): Promise<boolean> {
        const row = this.getRowLocator(productName);
        return await row.count() > 0;
    }

    // Get product price by name or index
    async getProductPrice(identifier: string | number): Promise<string | null> {
        const item = await this.getCartItem(identifier);
        return item ? item.price : null;
    }

    // Get product image by name or index
    async getProductImage(identifier: string | number): Promise<string | null> {
        const item = await this.getCartItem(identifier);
        return item ? item.imageUrl : null;
    }

    // Get product name by index (useful when you have index but need name)
    async getProductName(index: number): Promise<string | null> {
        const item = await this.getCartItem(index);
        return item ? item.name : null;
    }

    // Check if cart is empty
    async isEmpty(): Promise<boolean> {
        const count = await this.getCartItemCount();
        return count === 0;
    }

    // Get total cart value
    async getTotalValue(): Promise<number> {
        const items = await this.getAllCartItems();
        return items.reduce((total, item) => {
            const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
            return total + (isNaN(price) ? 0 : price);
        }, 0);
    }

    // Wait for cart to load
    async waitForLoad(): Promise<void> {
        await this.tableBody.waitFor({ state: 'visible' });
        await this.page.waitForLoadState('networkidle');
    }

    // Wait for specific product to appear in cart
    async waitForProduct(productName: string, timeout: number = 10000): Promise<void> {
        const row = this.getRowLocator(productName);
        await row.waitFor({ state: 'visible', timeout });
    }

    // Wait for product to be removed from cart
    async waitForProductRemoval(productName: string, timeout: number = 10000): Promise<void> {
        const row = this.getRowLocator(productName);
        await row.waitFor({ state: 'hidden', timeout });
    }

    // Wait for specific number of items
    async waitForItemCount(expectedCount: number, timeout: number = 10000): Promise<void> {
        if (expectedCount === 0) {
            await this.page.waitForFunction(
                () => {
                    const tbody = document.querySelector('#tbodyid');
                    return !tbody || tbody.children.length === 0;
                },
                undefined,
                { timeout }
            );
        } else {
            await this.waitForElementCount(this.getCartRows(), expectedCount, timeout);
        }
    }

    /**
     * Wait for element count to match expected count
     * @param locator - The element locator
     * @param expectedCount - The expected count
     * @param timeout - Optional timeout in milliseconds
     */
    private async waitForElementCount(
        locator: Locator, 
        expectedCount: number, 
        timeout: number = 10000
    ): Promise<void> {
        let attempts = 0;
        const maxAttempts = timeout / 500; // Check every 500ms
        
        while (attempts < maxAttempts) {
            const count = await locator.count();
            if (count === expectedCount) {
                return;
            }
            await new Promise(resolve => setTimeout(resolve, 500));
            attempts++;
        }
        
        throw new Error(`Element count did not match expected count ${expectedCount} within ${timeout}ms`);
    }
}