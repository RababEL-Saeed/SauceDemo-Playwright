import { expect, Locator, Page } from "@playwright/test";

export class cartpage {

    private readonly cartTitle ;   
    private readonly checkoutButton ;
    private readonly BackBag ;


    constructor (page: Page ) { // WHY PAGE WORKED IN CAPITAL AND NOT IN SMALL LETTER
        this.cartTitle = page.locator('[data-test="title"]');
        this.checkoutButton = page.locator('[data-test="checkout"]')
        this.BackBag = page.getByText('Sauce Labs Backpackcarry.');

    }


    async assertCartTitleIsVisible() {
        await expect(this.cartTitle).toBeVisible();
    }

       async assertBackBagIsVisibleIncart() {
        await expect(this.checkoutButton).toBeVisible();
    }

      async assertCheckoutButtonIsVisible() {
        await this.checkoutButton.isVisible();
    }


     async clickOnCheckoutButton() {
        await this.checkoutButton.click();  
    }
    

}