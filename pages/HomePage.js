import { expect } from '@playwright/test';

export class HomePage {
    constructor(page) {
        this.page = page;

        // Header locators
        this.logo = page.locator('img[src="/static/images/home/logo.png"]');
        this.productsLink = page.locator('a[href="/products"]');
        this.cartLink = page.locator('.navbar-nav a[href="/view_cart"]');
        this.contactUsLink = page.locator('a[href="/contact_us"]');
    }

    // Verify home page elements
    async verifyHomePage() {
        await expect(this.logo).toBeVisible();
        await expect(this.productsLink).toBeVisible();
        await expect(this.cartLink).toBeVisible();
        await expect(this.contactUsLink).toBeVisible();
    }
}