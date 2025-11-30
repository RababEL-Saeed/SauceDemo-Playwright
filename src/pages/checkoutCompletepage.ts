import { expect, Locator, Page } from "@playwright/test";
export class checkoutcompletepage {

    private readonly checkoutcompletetittle ;  // readonly to be assigned only once on the constractor
    private readonly BackkTohomeButton ;



    constructor(page: Page) {
       this.checkoutcompletetittle = page.locator('[data-test="title"]');
       this.BackkTohomeButton =page.locator('[data-test="back-to-products"]')  ;
    }



    async assertcheckoutcompletetittleIsVisible() {
        await expect(this.checkoutcompletetittle).toBeVisible();
    }

   async assertBackkTohomeButtonVisible () {
        await expect (this.BackkTohomeButton).toBeVisible();
   }

}