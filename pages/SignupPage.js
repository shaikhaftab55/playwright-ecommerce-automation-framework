// signup page actions
export class SignupPage {

    constructor(page){
        this.page = page

        // Signup locators
        this.signupLoginLink = page.locator('a[href="/login"]')
        this.nameInput = page.locator('input[data-qa="signup-name"]')
        this.emailInput = page.locator('input[data-qa="signup-email"]')
        this.signupButton = page.locator('button[data-qa="signup-button"]')

        // Account information locators
        this.mrTitleRadio = page.locator('#id_gender1');
        this.passwordInput = page.locator('[data-qa="password"]');
        this.dayDropdown = page.locator('[data-qa="days"]');
        this.monthDropdown = page.locator('[data-qa="months"]');
        this.yearDropdown = page.locator('[data-qa="years"]');
        this.newsletterCheckbox = page.locator('#newsletter');
        this.offersCheckbox = page.locator('#optin');

        // Address information locators
        this.firstNameInput = page.locator('[data-qa="first_name"]');
        this.lastNameInput = page.locator('[data-qa="last_name"]');
        this.companyInput = page.locator('[data-qa="company"]');
        this.addressInput = page.locator('[data-qa="address"]');
        this.countryDropdown = page.locator('[data-qa="country"]');
        this.stateInput = page.locator('[data-qa="state"]');
        this.cityInput = page.locator('[data-qa="city"]');
        this.zipcodeInput = page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');

        // Verification locators
        this.newUserSignupText = page.getByText('New User Signup!');
        this.accountInfoText = page.getByText('Enter Account Information');
        this.accountCreatedText = page.locator('[data-qa="account-created"]');
        this.loggedInUserText = page.locator('a:has-text("Logged in as")');

        // Action locators
        this.createAccountButton = page.locator('[data-qa="create-account"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

     // Open signup page
    async openSignupPage() {
        await this.signupLoginLink.click();
    }

    // Enter signup details
    async enterSignupDetails(name, email) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    // Fill account information
    async fillAccountInformation(password) {
        await this.mrTitleRadio.check();
        await this.passwordInput.fill(password);
        await this.dayDropdown.selectOption('27');
        await this.monthDropdown.selectOption('February');
        await this.yearDropdown.selectOption('2001');
        await this.newsletterCheckbox.check();
        await this.offersCheckbox.check();
    }

    // Fill address information
    async fillAddressInformation(user) {
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.companyInput.fill(user.company);
        await this.addressInput.fill(user.address);
        await this.countryDropdown.selectOption(user.country);
        await this.stateInput.fill(user.state);
        await this.cityInput.fill(user.city);
        await this.zipcodeInput.fill(user.zipcode);
        await this.mobileNumberInput.fill(user.mobileNumber);
    }

    // Create account
    async createAccount() {
        await this.createAccountButton.click();
    }

    // Continue after account creation
    async continueAfterAccountCreated() {
        await this.continueButton.click();
    }
    }

    