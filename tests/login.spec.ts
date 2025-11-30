import { test } from "../src/fixture/fixture.ts";

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.APP_URL!, { waitUntil: "load" });
});

test("Verify successful login", async ({ loginPage}) => {
    await loginPage.login(process.env.USERNAME! , process.env.PASSWORD!);
    await loginPage.AssertSuccessfullLogIn();
    // await homePage.assertWelcomeSubHeaderIsVisible();

});
