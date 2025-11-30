import { expect, Locator, Page } from "@playwright/test";

export class homePage {

    private readonly appLogo ;  // readonly to be assigned only once on the constractor 
    private readonly addBackBagToCartbutton ;
    private readonly  cartBadge ;

    constructor(page: Page) {
        this.appLogo = page.getByText('Swag Labs');
        this.addBackBagToCartbutton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-link"]');

    }               


    async assertAppLogoIsVisible() {
        await expect(this.appLogo).toBeVisible();
    }
    async clickonAddBackBagToCartbutton() {
        await this.addBackBagToCartbutton.click();
    }

    async assertCartBadgeHasText(expectedText: string) {
        await expect(this.cartBadge).toHaveText("1");
    }

      async clickOnCartBadgebutton() {
        await this.cartBadge.click();
    }



   
    
}   









