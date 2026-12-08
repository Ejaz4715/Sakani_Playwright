import { test, expect } from '@playwright/test';
import path from 'node:path';
import { DateUtils } from '@pages/utils/DateUtils';
import { WebApp, Products } from '@base-class/web-app';
import { logStep } from '@helpers/LogSteps';
import { DataHelper } from '@helpers/DataHelper';

const SERVICE = 'update-balady-plus-url';
const readServiceData = () => DataHelper.readData().services[SERVICE];
const readEnvironments = () => DataHelper.readData().environments;

test.describe('Update Balady+ URL', () => {
    test('SAK-2207-01 Verify the functionality of view location button and map preview is exists in project details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
        await logStep('Step 00: Read data from json relative to the service');
        const data = readServiceData();
        const environments = readEnvironments();
        const app = new WebApp(page);
        const userPortalUrl = environments.userPortalUrl;
        const projectName = data.projectName;

        await logStep('Step 01: Open the user portal and login');
        await app.loginPage.gotoHomePage(userPortalUrl);
        await app.loginPage.acceptCookies();

        await logStep('Step 02: Find the project');
        await app.updateBaladyPlusUrlPage.clickOnSearchButton();
        await app.marketplaceLandingPage.searchForProject(projectName);

        await logStep('Step 03: Verify the get direction button is present');
        await app.updateBaladyPlusUrlPage.verifyViewLocationButtonIsPresent();

        await logStep('Step 04: Verify the map preview is present');
        await app.updateBaladyPlusUrlPage.verifyMapPreviewIsPresent();

        await logStep('Step 05: Click on get direction then verify user navigate to download app page');
        const popupPromise = page.waitForEvent('popup');
        await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
        const popupPage = await popupPromise;
        await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    });



    // test('SAK-2207-02 Verify map preview exist in project details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    //     await logStep('Step 00: Read data from json relative to the service');
    //     const data = readServiceData();
    //     const environments = readEnvironments();
    //     const app = new WebApp(page);
    //     const userPortalUrl = environments.userPortalUrl;
    //     const projectName = data.projectName;

    //     await logStep('Step 01: Open the user portal and login');
    //     await app.loginPage.gotoHomePage(userPortalUrl);
    //     await app.loginPage.acceptCookies();

    //     await logStep('Step 02: Find the project');
    //     await app.updateBaladyPlusUrlPage.clickOnSearchButton();
    //     await app.marketplaceLandingPage.searchForProject(projectName);

    //     await logStep('Step 03: Verify the map preview is present');
    //     await app.updateBaladyPlusUrlPage.verifyMapPreviewIsPresent();


    // });
    // test('SAK-2207-03 Verify the functionality of view location button in project details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    //     await logStep('Step 00: Read data from json relative to the service');
    //     const data = readServiceData();
    //     const environments = readEnvironments();
    //     const app = new WebApp(page);
    //     const userPortalUrl = environments.userPortalUrl;
    //     const projectName = data.projectName;

    //     await logStep('Step 01: Open the user portal and login');
    //     await app.loginPage.gotoHomePage(userPortalUrl);
    //     await app.loginPage.acceptCookies();

    //     await logStep('Step 02: Find the project');
    //     await app.updateBaladyPlusUrlPage.clickOnSearchButton();
    //     await app.marketplaceLandingPage.searchForProject(projectName);

    //     await logStep('Step 03: Click on get direction then verify user navigate to download app page');
    //     const popupPromise = page.waitForEvent('popup');
    //     await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
    //     const popupPage = await popupPromise;
    //     await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    // });
    test('SAK-2207-02 Verify the functionality of view location button and map preview is exists in NHC destinations', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
        await logStep('Step 00: Read data from json relative to the service');
        const data = readServiceData();
        const environments = readEnvironments();
        const app = new WebApp(page);
        const userPortalUrl = environments.userPortalUrl;
        const megaProjectName = data.megaProjectName;

        await logStep('Step 01: Open the user portal and login');
        await app.loginPage.gotoHomePage(userPortalUrl);
        await app.loginPage.acceptCookies();

        await logStep('Step 02: Find the project');
        await app.updateBaladyPlusUrlPage.clickOnSearchButton();
        await app.marketplaceLandingPage.searchForProject(megaProjectName);

        await logStep('Step 03: Verify the get direction button is present');
        await app.loginPage.acceptCookies();
        await app.updateBaladyPlusUrlPage.verifyViewLocationButtonIsPresent();

         await logStep('Step 04: Verify the map preview is present');
        await app.updateBaladyPlusUrlPage.verifyMapPreviewIsPresent();

        await logStep('Step 05: Click on get direction then verify user navigate to download app page');
        const popupPromise = page.waitForEvent('popup');
        await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
        const popupPage = await popupPromise;
        await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    });

    // test('SAK-2207-05 Verify the functionality of view location button in NHC destinations', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    //     await logStep('Step 00: Read data from json relative to the service');
    //     const data = readServiceData();
    //     const environments = readEnvironments();
    //     const app = new WebApp(page);
    //     const userPortalUrl = environments.userPortalUrl;
    //     const megaProjectName = data.megaProjectName;

    //     await logStep('Step 01: Open the user portal and login');
    //     await app.loginPage.gotoHomePage(userPortalUrl);
    //     await app.loginPage.acceptCookies();

    //     await logStep('Step 02: Find the project');
    //     await app.updateBaladyPlusUrlPage.clickOnSearchButton();
    //     await app.marketplaceLandingPage.searchForProject(megaProjectName);

    //     await logStep('Step 03: Click on get direction then verify user navigate to download app page');
    //     await app.loginPage.acceptCookies();
    //     const popupPromise = page.waitForEvent('popup');
    //     await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
    //     const popupPage = await popupPromise;
    //     await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    // });

    test('SAK-2207-03 Verify the functionality of view location button and map preview is exists in unit details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
        await logStep('Step 00: Read data from json relative to the service');
        const data = readServiceData();
        const environments = readEnvironments();
        const app = new WebApp(page);
        const userPortalUrl = environments.userPortalUrl;
        const projectName = data.projectName;

        await logStep('Step 01: Open the user portal and login');
        await app.loginPage.gotoHomePage(userPortalUrl);
        await app.loginPage.acceptCookies();

        await logStep('Step 02: Find the project and open its unit model');
        await app.updateBaladyPlusUrlPage.clickOnSearchButton();
        await app.marketplaceLandingPage.searchForProject(projectName);
        await app.projectDetailsPage.openUnitsAndScroll();

        await logStep('Step 03: Open a unit and start the booking');
        const page1Promise = page.waitForEvent('popup');
        await app.marketplaceLandingPage.openResidentialUnit();
        const page1 = await page1Promise;
        const page2Promise = page1.waitForEvent('popup');
        {
            const unitApp = new WebApp(page1);
            await unitApp.projectUnitsPage.openUnitInPopup(1);
        }
        const page2 = await page2Promise;

       await logStep('Step 04: Verify the get direction button is present');
        await app.updateBaladyPlusUrlPage.verifyViewLocationButtonIsPresent();

        await logStep('Step 05: Verify the map preview is present');
        await app.updateBaladyPlusUrlPage.verifyMapPreviewIsPresent();

        await logStep('Step 06: Click on get direction then verify user navigate to download app page');
        const popupPromise = page.waitForEvent('popup');
        await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
        const popupPage = await popupPromise;
        await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    });
    // test('SAK-2207-07 Verify map preview exist in unit details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    //     await logStep('Step 00: Read data from json relative to the service');
    //     const data = readServiceData();
    //     const environments = readEnvironments();
    //     const app = new WebApp(page);
    //     const userPortalUrl = environments.userPortalUrl;
    //     const projectName = data.projectName;

    //     await logStep('Step 01: Open the user portal and login');
    //     await app.loginPage.gotoHomePage(userPortalUrl);
    //     await app.loginPage.acceptCookies();

    //     await logStep('Step 02: Find the project and open its unit model');
    //     await app.updateBaladyPlusUrlPage.clickOnSearchButton();
    //     await app.marketplaceLandingPage.searchForProject(projectName);
    //     await app.projectDetailsPage.openUnitsAndScroll();

    //     await logStep('Step 03: Open a unit and start the booking');
    //     const page1Promise = page.waitForEvent('popup');
    //     await app.marketplaceLandingPage.openResidentialUnit();
    //     const page1 = await page1Promise;
    //     const page2Promise = page1.waitForEvent('popup');
    //     {
    //         const unitApp = new WebApp(page1);
    //         await unitApp.projectUnitsPage.openUnitInPopup(1);
    //     }
    //     const page2 = await page2Promise;

    //     await logStep('Step 04: Verify the map preview is present');
    //     await app.updateBaladyPlusUrlPage.verifyMapPreviewIsPresent();
    // });
    // test('SAK-2207-08 Verify the functionality of view location button in unit details', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    //     await logStep('Step 00: Read data from json relative to the service');
    //     const data = readServiceData();
    //     const environments = readEnvironments();
    //     const app = new WebApp(page);
    //     const userPortalUrl = environments.userPortalUrl;
    //     const projectName = data.projectName;

    //     await logStep('Step 01: Open the user portal and login');
    //     await app.loginPage.gotoHomePage(userPortalUrl);
    //     await app.loginPage.acceptCookies();

    //     await logStep('Step 02: Find the project and open its unit model');
    //     await app.updateBaladyPlusUrlPage.clickOnSearchButton();
    //     await app.marketplaceLandingPage.searchForProject(projectName);
    //     await app.projectDetailsPage.openUnitsAndScroll();

    //     await logStep('Step 03: Open a unit and start the booking');
    //     const page1Promise = page.waitForEvent('popup');
    //     await app.marketplaceLandingPage.openResidentialUnit();
    //     const page1 = await page1Promise;
    //     const page2Promise = page1.waitForEvent('popup');
    //     {
    //         const unitApp = new WebApp(page1);
    //         await unitApp.projectUnitsPage.openUnitInPopup(1);
    //     }
    //     const page2 = await page2Promise;
    //     await logStep('Step 04: Click on get direction then verify user navigate to download app page');
    //     const popupPromise = page.waitForEvent('popup');
    //     await app.updateBaladyPlusUrlPage.clickOnGetDirectionButton();
    //     const popupPage = await popupPromise;
    //     await app.updateBaladyPlusUrlPage.verifyUserNavigateToDownloadAppPage(popupPage);
    // });
});