import { expect } from "@playwright/test";

// Product details page actions
export class ProductDetailsPage {
  constructor(page) {
    this.page = page;

    // Product details locator
    this.viewProductButton = page.locator('a[href="/product_details/2"]');

    // Product information locators
    this.productName = page.locator("//h2[text()='Men Tshirt']");
    this.productCategory = page.locator(".product-information p").first();
    this.productPrice = page.locator(".product-information span span");

    // Product status locators
    this.availabilityText = page.locator(".product-information p").nth(1);
    this.conditionText = page.locator(".product-information p").nth(2);
    this.brandText = page.locator(".product-information p").nth(3);

    // Action locators
    this.quantityInput = page.locator("#quantity");
    this.addToCartButton = page.locator("button.cart");
  }

  // Open product details page
  async openProductDetails() {
    await this.viewProductButton.click();
  }

  // Verify product details page
  async verifyProductDetailsPage() {
    await expect(this.page).toHaveURL(/product_details/);
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toContainText("Rs.");

    await expect(this.availabilityText).toContainText("Availability");
    await expect(this.conditionText).toContainText("Condition");
    await expect(this.brandText).toContainText("Brand");

    await expect(this.quantityInput).toHaveValue("1");
    await expect(this.addToCartButton).toBeVisible();
  }
}