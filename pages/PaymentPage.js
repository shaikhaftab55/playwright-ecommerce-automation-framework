import { expect } from "@playwright/test";

export class PaymentPage {
  constructor(page) {
    this.page = page;

    // Payment form locators
    this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');

    // Payment button
    this.payAndConfirmOrderButton = page.locator('[data-qa="pay-button"]');

    // Order placed page locators
    this.orderPlacedText = page.locator('[data-qa="order-placed"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  // Verify payment page
  async verifyPaymentPage() {
    await expect(this.nameOnCardInput).toBeVisible();
    await expect(this.cardNumberInput).toBeVisible();
    await expect(this.cvcInput).toBeVisible();
    await expect(this.expiryMonthInput).toBeVisible();
    await expect(this.expiryYearInput).toBeVisible();
    await expect(this.payAndConfirmOrderButton).toBeVisible();
  }

  // Fill payment details
  async fillPaymentDetails(payment) {
    await this.nameOnCardInput.fill(payment.nameOnCard);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvcInput.fill(payment.cvc);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
  }

  // Complete payment
  async confirmPayment() {
    await this.payAndConfirmOrderButton.click();
  }

  // Verify order placed
  async verifyOrderPlaced() {
    await expect(this.orderPlacedText).toBeVisible();
    await expect(this.orderPlacedText).toHaveText("Order Placed!");
  }

  // Continue after order placed
  async continueAfterOrderPlaced() {
    await expect(this.continueButton).toBeVisible();
    await this.continueButton.click();
  }
}
