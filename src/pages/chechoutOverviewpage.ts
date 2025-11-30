import { expect, Locator, Page } from "@playwright/test";
export class checkoutOverviewpage {

    private readonly checkoutOverviewpagetittle ;  // readonly to be assigned only once on the constractor
    private readonly finishButton ;
    private  readonly cartlist ;        



    constructor(page: Page) {
       this.checkoutOverviewpagetittle = page.locator('[data-test="title"]');
       this.finishButton = page.locator('[data-test="finish"]')  
       this.cartlist = page.locator('[data-test="cart-list"]');
    }


        async assertCheckoutOverviewpagetittleIsVisible() {
        await expect(this.checkoutOverviewpagetittle).toBeVisible();


}
            async clickOnFinishButton() {
        await this.finishButton.click();
    }

}