import {MainPage} from "../pages/mainPage";
import {test} from "@playwright/test";

test("Делаем разные штуки", async ({ page }) => {
    //arrange
    const mainPage = new MainPage(page);

    //act
    await mainPage.openMainPage();
    //await mainPage.clickOnFirstItem();
    //await mainPage.clickOnItem();
    //await mainPage.openAboutPage();
    //await mainPage.fillSearchInput("zRrsZzygwXfTKzgswOYSJPmYAL")

    //assert
    //await mainPage.openMainPage();
    //await mainPage.waitForOpen();
});
