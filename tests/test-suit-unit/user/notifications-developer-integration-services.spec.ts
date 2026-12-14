import { test, expect } from '@playwright/test';
import path from 'node:path';
import { DateUtils } from '@pages/utils/DateUtils';
import { WebApp, Products } from '@base-class/web-app';
import { logStep } from '@helpers/LogSteps';
import { DataHelper } from '@helpers/DataHelper';

const SERVICE = 'notifications-developer-integration-services';
const readServiceData = () => DataHelper.readData().services[SERVICE];
const readEnvironments = () => DataHelper.readData().environments;

test.describe('Notifications Developer Integration Services', () => {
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
});