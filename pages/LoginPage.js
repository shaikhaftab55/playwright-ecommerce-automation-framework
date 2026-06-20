// Login page actions
export class LoginPage {
    constructor(page) {
        this.page = page;

        // Login locators
        this.signupLoginLink = page.locator('a[href="/login"]');
        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        // Verification locators
        this.loginToAccountText = page.getByText('Login to your account');
        this.logoutButton = page.getByText('Logout');
    }

    // Open login page
    async openLoginPage() {
        await this.signupLoginLink.click();
    }

    // Login with valid credentials
    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}