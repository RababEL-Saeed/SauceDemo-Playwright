import { expect, Locator, Page } from "@playwright/test";
export class checkoutInfopage {

    private readonly firstNameInput ;  
    private readonly lastNameInput ;
    private readonly  postalCodeInput ;
    private  readonly continueButton ;
    private  readonly checkoutInfoPageTitle ;


    constructor(page: Page) {
       this.firstNameInput = page.locator('[data-test="firstName"]');
       this.lastNameInput = page.locator('[data-test="lastName"]');   
       this.postalCodeInput = page.locator('[data-test="postalCode"]');
       this.continueButton = page.locator('[data-test="continue"]');
       this.checkoutInfoPageTitle = page.locator('[data-test="title"]');
    }


     async enterFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }
        async enterLastName(lastName: string) { 
        await this.lastNameInput.fill(lastName);
    }

        async enterPostalCode(postalCode: string) {
        await this.postalCodeInput.fill(postalCode);
    }
  
       async assertCheckoutInfoPageTitleIsVisible() {
        await expect(this.checkoutInfoPageTitle).toBeVisible();
    }

          async clickOnContinueButton() {
        await this.continueButton.click();
    }














}