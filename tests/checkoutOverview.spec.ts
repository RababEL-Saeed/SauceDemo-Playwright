import { test } from "../src/fixture/fixture";

test.beforeEach(async ({ page }) => {

    await page.goto(process.env.APP_URL!, { waitUntil: "load" });
});



test('Verify checkout information submission', async ({ homePage, loginPage,cartpage,checkoutInfoPage,checkoutOverviewPage,checkoutcompletepage }) => {

    await loginPage.login(process.env.USERNAME!, process.env.PASSWORD!);
    await homePage.clickonAddBackBagToCartbutton();
    await homePage.assertCartBadgeHasText("1");
    await homePage.clickOnCartBadgebutton();
    await cartpage.clickOnCheckoutButton();
    await checkoutInfoPage.enterFirstName("rabab"); 
    await checkoutInfoPage.enterLastName("ali");
    await checkoutInfoPage.enterPostalCode("12345");
    await checkoutInfoPage.clickOnContinueButton();
    await checkoutOverviewPage.assertCheckoutOverviewpagetittleIsVisible();
    await checkoutOverviewPage.clickOnFinishButton();
    await checkoutcompletepage.assertcheckoutcompletetittleIsVisible();
    await checkoutcompletepage.assertBackkTohomeButtonVisible();    

   
});  


// test.afterEach(async ({ page }) => {
//     await page.close();
// });


    