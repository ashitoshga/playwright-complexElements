import{ Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage'

export class LoginPage extends BasePage{

    constructor(page: Page)
    {
        super(page);
    }

    get url(): string
    {
        return '/';     //check baseUrl in the Playwright.config.ts
    }

    //Locators (use getters for lazy evaluation)

    get emailInput(): Locator
    {
        return this.page.locator('[data-test="username"]');
    }
    get password(): Locator
    {
        return this.page.locator('[data-test="password"]');
    }
    get fisrtName(): Locator
    {
        return this.page.locator('[data-test="username"]');
    }
    get lastName(): Locator
    {
        return this.page.locator('[data-test="password"]');
    }
        get address(): Locator
    {
        return this.page.locator('[data-test="password"]');
    }
        get mobile(): Locator
    {
        return this.page.locator('[data-test="password"]');
    }
    get submitBtn(): Locator
    {
        return this.page.getByRole('button', {name: 'Login'});
    }
    get errorMsg(): Locator
    {
        return this.page.locator('[data-test="error"]');
    }
    get forgotPwdLink(): Locator
    {
        return this.page.getByRole('link', {name: 'Forgot password?'});
    }
    get homePageTitle(): Locator
    {
        return this.page.locator('[data-test="title"]');
    }

    //User Actions on the Login Page
    async login(email: string, password: string)
    {
        await this.emailInput.fill(email);
        await this.password.fill(password);
        await this.submitBtn.click();
    }

        async registerUser(firstName: string, lastName: string, address: string, mobile: string, email: string, password: string)
    {
        await this.emailInput.fill(firstName);
        await this.password.fill(lastName);
        await this.emailInput.fill(address);
        await this.password.fill(mobile);
        await this.emailInput.fill(email);
        await this.password.fill(password);
        await this.submitBtn.click();
    }

    async loginAndExpectDashboard(email: string, password: string)
    {
        await this.emailInput.fill(email);
        await this.password.fill(password);
        await this.submitBtn.click();
        await expect(this.page).toHaveURL('/.*inventory/');
        await expect(this.homePageTitle).toContainText('Products');
    }

    async loginWithInvalidCredentials(email:string, password: string)
    {
        await this.login(email, password)
        await expect(this.errorMsg).toBeVisible();  
    }
}
