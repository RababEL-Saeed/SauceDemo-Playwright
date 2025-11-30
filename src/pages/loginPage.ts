import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
    private readonly username;
    private readonly password;
    private readonly loginButton; // Added loginButton locator
    private readonly appLogo;
    

    constructor(page: Page) {
        this.username = page.locator('[data-test="username"]');
        this.password = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.appLogo = page.getByText('Swag Labs');
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click(); // Click the login button
    }

    async AssertSuccessfullLogIn() {
        await expect(this.appLogo).toBeVisible();
    }
}
