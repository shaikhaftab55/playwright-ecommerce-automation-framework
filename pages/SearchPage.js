import { expect } from '@playwright/test';

export class SearchPage {
    constructor(page) {
        this.page = page;

        // Search locators
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');

        // Verification locators
        this.searchedProductsTitle = page.getByText('Searched Products');
        this.productName = page.locator('.productinfo p');
    }

    // Search product
    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    // Verify search result
    async verifySearchResult(productName) {
        await expect(this.searchedProductsTitle).toBeVisible();
        await expect(this.productName.first()).toContainText(productName);
    }
}