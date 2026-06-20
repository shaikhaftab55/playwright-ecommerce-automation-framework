import { test, expect } from "@playwright/test";
import userData from "../data/userData.json";

import {SignupPage} from "../pages/SignupPage"
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { SearchPage } from "../pages/SearchPage";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { PaymentPage } from "../pages/PaymentPage";

test("Verify complete ecommerce purchase flow", async ({ page }) => {
  const signupPage = new SignupPage(page);
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const searchPage = new SearchPage(page);
  const productDetailsPage = new ProductDetailsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const paymentPage = new PaymentPage(page);

  await page.goto("/");

  /*// Register new user
    await signupPage.openSignupPage();
    await expect(signupPage.newUserSignupText).toBeVisible();

    await signupPage.enterSignupDetails(userData.newuser.name,userData.newuser.email);
    await expect(signupPage.accountInfoText).toBeVisible();

    await signupPage.fillAccountInformation(userData.newuser.password);
    await signupPage.fillAddressInformation(userData.newuser);
    await signupPage.createAccount();

    await expect(signupPage.accountCreatedText).toHaveText('Account Created!');
    await signupPage.continueAfterAccountCreated();

    await expect(signupPage.loggedInUserText).toContainText(userData.newuser.name);
*/

  // Login user
  await loginPage.openLoginPage();
  await expect(loginPage.loginToAccountText).toBeVisible();
  await loginPage.login(userData.login.email, userData.login.password);
  await expect(loginPage.logoutButton).toBeVisible();

  // Verify home page
  await homePage.verifyHomePage();

  // Verify products page
  await productsPage.openProductsPage();
  await productsPage.verifyProductsPage();

  // Search product
  await searchPage.searchProduct(userData.product.searchItem);
  await searchPage.verifySearchResult(userData.product.searchItem);

  // Verify product details page
  await productDetailsPage.openProductDetails();
  await productDetailsPage.verifyProductDetailsPage();

  // Add product to cart and verify cart
  await cartPage.addProductToCart();
  await cartPage.verifyCartPage(userData.product.searchItem);

  // Verify checkout page and place order
  await checkoutPage.openCheckoutPage();
  await checkoutPage.verifyCheckoutPage(userData.product.searchItem);
  await checkoutPage.addComment("Please deliver on time");
  await checkoutPage.placeOrder();

  // Complete payment and verify order confirmation
  await paymentPage.verifyPaymentPage();
  await paymentPage.fillPaymentDetails(userData.payment);
  await paymentPage.confirmPayment();
  await paymentPage.verifyOrderPlaced();
  await paymentPage.continueAfterOrderPlaced();
});


