import { expect } from "@playwright/test";

export class CartPage {
  constructor(page) {
    this.page = page;

    // Add to cart locators
    this.addToCartButton = page.locator("button.cart");

    // Cart popup locators
    this.addedMessage = page.getByText("Added!");
    this.viewCartLink = page.getByRole("link", { name: /View Cart/i });

    // Cart page locators
    this.shoppingCartText = page.getByText("Shopping Cart");
    this.productName = page.locator(".cart_description h4 a");
    this.productPrice = page.locator(".cart_price p");
    this.productQuantity = page.locator(".cart_quantity button");
    this.productTotal = page.locator(".cart_total_price");
    this.checkoutButton = page.locator("//a[text()='Proceed To Checkout']");
  }

  // Add product and open cart
  async addProductToCart() {
    await this.addToCartButton.click();
    await expect(this.addedMessage).toBeVisible();
    await this.viewCartLink.click();
  }

  // Verify cart page
  async verifyCartPage(productName) {
    await expect(this.page).toHaveURL(/.*view_cart/);
    await expect(this.shoppingCartText).toBeVisible();
    await expect(this.productName.first()).toContainText(productName);
    await expect(this.productPrice.first()).toBeVisible();
    await expect(this.productQuantity.first()).toHaveText("1");
    await expect(this.productTotal.first()).toBeVisible();
    await expect(this.checkoutButton).toBeVisible();
  }
}