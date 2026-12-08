import { test, expect } from '@playwright/test';
import path from 'node:path';
import { DateUtils } from '@pages/utils/DateUtils';
import { WebApp, Products } from '@base-class/web-app';
import { logStep } from '@helpers/LogSteps';
import { DataHelper } from '@helpers/DataHelper';

const SERVICE = 'update-sakani-services-page';
const readServiceData = () => DataHelper.readData().services[SERVICE];
const readEnvironments = () => DataHelper.readData().environments;

test.describe('Update Sakani Services Page', () => {
    test('SAK-1927-01 Admin configure service settings from cms', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
        await logStep('Step 00: Read data from json relative to the service');
        const data = readServiceData();
        const environments = readEnvironments();
        const app = new WebApp(page);
        const adminEmailCms = data.adminEmailCms;
        const adminPasswordCms = data.adminPasswordCms;
        const cmsUrl = environments.cmsUrl;

        await logStep('Step 01: Open the cms portal and login');
        await app.updateSakaniServicesPage.gotoHomePage(cmsUrl);
        await app.updateSakaniServicesPage.fillEmail(adminEmailCms);
        await app.updateSakaniServicesPage.fillPassword(adminPasswordCms);
        await app.updateSakaniServicesPage.clickOnSigninButton();

        await logStep('Step 02: Select sakani');
        await app.updateSakaniServicesPage.selectSakani();

        await logStep('Step 03: Navigate to a service setting');
        await app.updateSakaniServicesPage.clickOnPagesFromSideMenu();
        await app.updateSakaniServicesPage.selectService();

        await logStep('Step 04: Configure service introduction setting');
        await app.updateSakaniServicesPage.configureServiceIntroduction();

        await logStep('Step 05: Configure related services setting');
        await app.updateSakaniServicesPage.configureRelatedServices();

         await logStep('Step 06: Configure service rating setting');
        await app.updateSakaniServicesPage.configureServiceRating();

         await logStep('Step 07: Click on save if there any changes then verify all the changes are saved');
        const saveButtonClicked = await app.updateSakaniServicesPage.clickOnSaveButton();
        if (!saveButtonClicked) {
            return;
        }
        await app.updateSakaniServicesPage.verifyTheChangesAreSaved();
    });
     test('SAK-1927-02 Validate the rating section is present', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify service rating is present');
     await app.updateSakaniServicesPage.verifyServiceRatingIsPresent();
  });
    test('SAK-1927-03 Validate the launch date is displayed', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify launch date is present');
     await app.updateSakaniServicesPage.verifyLaunchDateIsPresent();
  });
  test('SAK-1927-04 Validate payment channels are displayed', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify payment channels is present');
     await app.updateSakaniServicesPage.verifyPaymentChannelsIsPresent();
  });
    test('SAK-1927-05 Validate service cost is displayed', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify service cost is present');
     await app.updateSakaniServicesPage.verifyServiceCostIsPresent();
  });
   test('SAK-1927-06 Validate post service sms is present', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify post service sms is present');
     await app.updateSakaniServicesPage.verifyPostServiceSmsIsPresent();
  });
    test('SAK-1927-07 Validate service language is present', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify post service language is present');
     await app.updateSakaniServicesPage.verifyPostServiceLanguageIsPresent();
  });
    test('SAK-1927-08 Validate the Conditions and Required Documents sections are present', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify the conditions and required documents sections are present');
     await app.updateSakaniServicesPage.verifyTermsAndConditionsWithRequiredDocumentsArePresent();
  });
  test('SAK-1927-09 Validate the Related services section is present', { annotation: [{ product: Products.Marketplace, type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const data = readServiceData();
    const environments = readEnvironments();
    const app = new WebApp(page);
    const userPortalUrl = environments.userPortalUrl;

    await logStep('Step 01: Open the user portal');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();

    await logStep('Step 02: Navigate to a service');
    await app.updateSakaniServicesPage.hoverOnServices();
    await app.updateSakaniServicesPage.clickOnCheckEligibilityService();

     await logStep('Step 03: Verify the related services section is present');
     await app.updateSakaniServicesPage.verifyRelatedServicesIsPresent();
  });
});