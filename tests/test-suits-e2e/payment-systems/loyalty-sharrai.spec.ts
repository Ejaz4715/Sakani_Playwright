import { test } from '@playwright/test';
import path from 'node:path';
import { WebApp, Products } from '@base-class/web-app';
import { DataHelper } from '@helpers/DataHelper';
import { logStep } from '@helpers/LogSteps';
import { DateUtils } from '@pages/utils/DateUtils';

const SERVICE = 'loyalty-sharrai';
const readServiceData = () => DataHelper.readData().services[SERVICE];
const readEnvironments = () => DataHelper.readData().environments;

test.describe('Loyalty Sharrai Program', () => {
  test('TC-01 Admin create new deal and activate it', { annotation: [{ product: Products.Loyalty, type: 'critical' }] as any }, async ({ page }) => {
    const app = new WebApp(page);
    await logStep('Step 00: Read data from json relative to the service');
    const environment = readEnvironments();
    const data = readServiceData();
    const { faker } = await import('@faker-js/faker');

    await logStep('Step 01: Login to admin portal');
    await app.adminProjectPage.login(environment.adminPortalUrl, data.adminUsername, data.adminPassword);

    const companyName = `Automation Test Company ${new Date()
      .toISOString()
      .replace(/[-:T.]/g, '')
      .slice(0, 14)}`;
    const dealName = `Automation Test Deal ${new Date()
      .toISOString()
      .replace(/[-:T.]/g, '')
      .slice(0, 14)}`;
    DataHelper.updateServiceData(SERVICE, 'companyName', companyName);
    DataHelper.updateServiceData(SERVICE, 'dealName', dealName);

    await logStep('Step 02: Navigate to add new partner');
    await app.adminLoyaltyPage.clickLoyaltyProgram();
    await app.adminLoyaltyPage.clickManagePartners();
    await app.adminLoyaltyPage.clickAddNewPartner();

    await logStep('Step 03: Fill company information');
    await app.adminLoyaltyPage.fillCompanyName(companyName);
    await app.adminLoyaltyPage.fillActivity('Automation Test Activity');
    await app.adminLoyaltyPage.selectIsActiveOption('نعم');
    await app.adminLoyaltyPage.fillContactPerson('Testing Automation User');
    await app.adminLoyaltyPage.fillContactEmail('test@email.com');
    await app.adminLoyaltyPage.fillContactPhone('588938198');
    await app.adminLoyaltyPage.fillContactWhatsapp('58893819');
    const random = faker.string.numeric({ length: 22, allowLeadingZeros: false });
    await app.adminLoyaltyPage.fillIbanNumber('SA' + random);
    await app.adminLoyaltyPage.fillBankAccountName('Al Rajhi');

    await logStep('Step 04: Upload logo > Save > Validate toast message');
    const imageFilePath = path.join(process.cwd(), 'src', 'data', 'Sample image 2.png');
    await app.adminLoyaltyPage.uploadFile(imageFilePath);
    await app.adminLoyaltyPage.clickSave();
    await app.adminLoyaltyPage.validatePartnerAddedSuccessMessage();

    await logStep('Step 05: Navigate to add new deal');
    await app.adminLoyaltyPage.clickManageDeals();
    await app.adminLoyaltyPage.clickAddNewOffer();
    await app.adminLoyaltyPage.selectCompanyName(companyName);

    await logStep('Step 06: Fill all the details > Save');
    const campaignStartDate = DateUtils.getDateWithOffsetAndFormat(0, 'DD/MM/YYYY');
    const campaignEndDate = DateUtils.getDateWithOffsetAndFormat(0, 'DD/MM/YYYY');

    await app.adminLoyaltyPage.fillCampaignStartDate(campaignStartDate);
    await app.adminLoyaltyPage.fillCampaignEndDate(campaignEndDate);
    await app.adminLoyaltyPage.fillPrice('5000');
    await app.adminLoyaltyPage.fillDiscount('2');
    await app.adminLoyaltyPage.fillAcceptableQuantityPerUser('1');
    await app.adminLoyaltyPage.selectSakaniCommissionType('كمية');
    await app.adminLoyaltyPage.fillSakaniCommissionValue('100');
    await app.adminLoyaltyPage.fillTitle(dealName);
    await app.adminLoyaltyPage.fillDescription(faker.lorem.paragraph());
    await app.adminLoyaltyPage.fillDetails(faker.lorem.paragraph());
    await app.adminLoyaltyPage.fillTermsAndConditions(faker.lorem.paragraph());
    await app.adminLoyaltyPage.clickSave();

    await logStep('Step 07: Import deal file > Save the file');
    await app.adminLoyaltyPage.clickDealIdentifiersTab();
    await app.adminLoyaltyPage.clickImportOfferCodes();
    const importDealFilePath = path.join(process.cwd(), 'src', 'data', 'deal-codes.xlsx');
    await app.adminLoyaltyPage.uploadDealFile(importDealFilePath);
    await app.adminLoyaltyPage.clickSave();
    await app.adminLoyaltyPage.validateTheFileImportToast();

    await logStep('Step 08: Commit the deal codes');
    await app.adminLoyaltyPage.clickFirstProcessedCell();
    await app.adminLoyaltyPage.clickApprove();
    await app.adminLoyaltyPage.clickConfirm();
    await app.adminLoyaltyPage.validateSendImportApprovalRequestToastMessageIsDisplayed();
    await app.adminLoyaltyPage.clickManageDeals();

    await logStep('Step 09: Change the deal status to Active');
    await app.adminLoyaltyPage.searchAndNavigateToDeal(companyName);
    await app.adminLoyaltyPage.clickEdit();
    await app.adminLoyaltyPage.selectStatusToActive('نشط');
    await app.adminLoyaltyPage.clickSave();
    await app.adminLoyaltyPage.clickYesOnPopUp();

    await logStep('Step 10: Validate the deal status is Active');
    await app.adminLoyaltyPage.verifyActiveStatusVisible(companyName, 'نشط');
  });

  test('TC-02 User buys the deal and pay', { annotation: [{ product: Products.Loyalty, type: 'critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read data from json relative to the service');
    const environment = readEnvironments();
    const data = readServiceData();
    const app = new WebApp(page);
    const userPortalUrl = environment.userPortalUrl;
    const userID = data.sakaniUserId;
    const dealName = data.dealName;

    await logStep('Step 01: Navigate to user portal > Login');
    await app.loginPage.gotoHomePage(userPortalUrl);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userID);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Navigate to sakani landing page');
    app.userLoyaltyPage.clickOnSakaniLogo();

    await logStep('Step 03: Select the deal to buy');
    app.userLoyaltyPage.clickLaterButton();
    app.userLoyaltyPage.clickBuyNowLinkOnLandingPage();
    app.userLoyaltyPage.clickBuyNowButtonOnDealDetailsPage();
    app.userLoyaltyPage.selectCreditCardPaymentRadio();
    app.userLoyaltyPage.clickContinuePayment();

    await logStep('Step 04: Pay the amount and validate the payment is successful');
    await page.waitForTimeout(20000);
    throw new Error('Intentional failure: payment test marked as failed.');
  });
});
