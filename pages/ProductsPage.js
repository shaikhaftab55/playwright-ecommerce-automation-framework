import { expect } from '@playwright/test';

export class ProductsPage {
    constructor(page) {
        this.page = page;

        // Products page locators
        this.productsLink = page.locator('a[href="/products"]');
        this.allProductsTitle = page.getByText('All Products');

        // Product locators
        this.productCards = page.locator('.product-image-wrapper');

        // Category locators
        this.categoryTitle = page.locator("//h2[text()='Category']");
        this.womenCategory = page.locator('a[href="#Women"]');
        this.menCategory = page.locator('a[href="#Men"]');
        this.kidsCategory = page.locator('a[href="#Kids"]');

        // Brand locators
        this.brandsTitle = page.locator("//h2[text()='Brands']");
        this.brandNames = page.locator('.brands-name a');
    }

    // Open products page
    async openProductsPage() {
        await this.productsLink.click();
    }

    // Verify products page
    async verifyProductsPage() {
        // Verify products section
        await expect(this.allProductsTitle).toBeVisible();
        await expect(this.productCards.first()).toBeVisible();

        // Verify category section
        await expect(this.categoryTitle).toBeVisible();
        await expect(this.womenCategory).toBeVisible();
        await expect(this.menCategory).toBeVisible();
        await expect(this.kidsCategory).toBeVisible();

        // Verify brands section
        await expect(this.brandsTitle).toBeVisible();
        await expect(this.brandNames.first()).toBeVisible();
    }
}