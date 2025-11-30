import { test } from "../src/fixture/fixture";



test.beforeEach(async ({ page }) => {

    await page.goto(process.env.APP_URL!, { waitUntil: "load" });
});


test("assert appLogo isvisible" ,async ({homePage, loginPage}) => {

await loginPage.login(process.env.USERNAME! , process.env.PASSWORD!);   
await homePage.assertAppLogoIsVisible();

});

test ("cartBadgeUpdated " ,async ({homePage, loginPage}) => {

    await loginPage.login(process.env.USERNAME! , process.env.PASSWORD!);   
    await homePage.clickonAddBackBagToCartbutton();
    await homePage.assertCartBadgeHasText("1");
}

);


