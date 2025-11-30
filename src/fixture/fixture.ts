import { test as pages } from "@playwright/test";
import { homePage } from "../pages/homepage";
import { LoginPage } from "../pages/loginPage";
import { cartpage } from "../pages/cartpage";
import { checkoutInfopage } from "../pages/checkoutInfopage";
import { checkoutOverviewpage } from "../pages/chechoutOverviewpage";
import { checkoutcompletepage } from "../pages/checkoutCompletepage";


type Fixture = {
    loginPage: LoginPage; 
    homePage: homePage;
    cartpage: cartpage;
    checkoutInfoPage: checkoutInfopage;
    checkoutOverviewPage: checkoutOverviewpage;
    checkoutcompletepage: checkoutcompletepage;
};

export const test = pages.extend<Fixture>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new homePage(page));
    },
    cartpage: async ({ page }, use) => {
        await use(new cartpage(page));
    }
    ,
    checkoutInfoPage: async ({ page }, use) => {
        await use(new checkoutInfopage(page));
    },
    checkoutOverviewPage: async ({ page }, use) => {
        await use(new checkoutOverviewpage(page));
    },
    checkoutcompletepage: async ({ page }, use) => {
        await use(new checkoutcompletepage(page));
    }
});


