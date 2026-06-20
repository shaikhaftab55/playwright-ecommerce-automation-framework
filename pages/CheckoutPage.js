import { expect } from "@playwright/test";

export class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Proceed to checkout button
    this.checkoutButton = page.getByText("Proceed To Checkout");

    // Section titles
    this.addressDetailsTitle = page.getByText("Address Details");
    this.reviewOrderTitle = page.getByText("Review Your Order");

    // Address sections
    this.deliveryAddress = page.locator("#address_delivery");
    this.billingAddress = page.locator("#address_invoice");

    // Order details
    this.productName = page.locator(".cart_description h4 a");
    this.productPrice = page.locator(".cart_price p");
    this.productQuantity = page.locator(".cart_quantity button");
    this.productTotal = page.locator(".cart_total_price");

    // Total amount
    this.totalAmount = page.getByText("Total Amount");

    // Comment box
    this.commentTextArea = page.locator('textarea[name="message"]');

    // Place order button
    this.placeOrderButton = page.locator('a[href="/payment"]');
  }

  // Open checkout page
  async openCheckoutPage() {
    await expect(this.checkoutButton).toBeVisible();
    await this.checkoutButton.click();
  }

  // Verify checkout page
  async verifyCheckoutPage(productName) {
    await expect(this.addressDetailsTitle).toBeVisible();
    await expect(this.reviewOrderTitle).toBeVisible();

    await expect(this.deliveryAddress).toBeVisible();
    await expect(this.billingAddress).toBeVisible();

    await expect(this.productName.first()).toContainText(productName);
    await expect(this.productPrice.first()).toBeVisible();
    await expect(this.productQuantity.first()).toHaveText("1");
    await expect(this.productTotal.first()).toBeVisible();

    await expect(this.totalAmount).toBeVisible();
    await expect(this.placeOrderButton).toBeVisible();
  }

  // Add comment
  async addComment(comment) {
    await this.commentTextArea.fill(comment);
  }

  // Place order
  async placeOrder() {
    await this.placeOrderButton.click();
  }
}