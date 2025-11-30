import { test } from "../src/fixture/fixture";



test.beforeEach(async ({ page }) => {

    await page.goto(process.env.APP_URL!, { waitUntil: "load" });
});



test('Verify that product added successfully to cart', async ({ homePage, loginPage,cartpage }) => {

    await loginPage.login(process.env.USERNAME!, process.env.PASSWORD!);
    await homePage.clickonAddBackBagToCartbutton();
    await homePage.assertCartBadgeHasText("1");
    await homePage.clickOnCartBadgebutton();
    await cartpage.assertBackBagIsVisibleIncart();
    await cartpage.assertCartTitleIsVisible();
    //await cartpage.assertCartPageUrl();
    //await cartpage.assertBackPackPriceInCart("$29.99");
    await cartpage.assertCheckoutButtonIsVisible;
    await cartpage.clickOnCheckoutButton();

});