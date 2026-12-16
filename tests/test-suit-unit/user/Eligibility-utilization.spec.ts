import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { WebApp } from '@base-class/web-app';
import { DataHelper } from '@helpers/DataHelper';
import { logStep } from '@helpers/LogSteps';
import { Header } from '@pages/components/Header';
import { UserProfilePage } from '@pages/UserProfilePage';
import { EligibilityUtilizationObjects } from '@objects/EligibilityUtilizationObjects';

const SERVICE = 'eligibility-utilization';
const readServiceData = () => DataHelper.readData().services[SERVICE];
const readEnvironments = () => DataHelper.readData().environments;
const utilizationMessages = EligibilityUtilizationObjects.bannerMessages;

async function setEnglishLanguage(page: Page): Promise<void> {
  await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/, { timeout: 60_000 });

  const html = page.locator('html');
  const language = await html.getAttribute('lang');
  if (!language?.toLowerCase().startsWith('en')) {
    await new Header(page).languageToggle.click();
  }
  await expect(html).toHaveAttribute('lang', /^en/i, { timeout: 30_000 });
}

test.describe('SAK-340 - [Eligibility] Add “Eligible - Previously Benefited from Housing Support” Classification ', () => {
  test('SAK-340-01 No Utilization status is shown for eligible user with no progress', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserNoProgress;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify eligibility status for a user with no support utilization');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.noUtilization;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-02 MSG01 is shown for active off-plan beneficiary booking', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveOffplanBooking;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify reservation status for an active off-plan beneficiary booking');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.offPlanReserved;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-03 MSG01 is shown for active off-plan private land booking', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveOffplanPrivateLandBooking;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify reservation status for an active off-plan private land booking');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.offPlanReserved;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-04 Booking details CTA redirects to the booking details page', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveOffplanPrivateLandBooking;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify the reservation details CTA opens booking details');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.offPlanReserved;
    const banner = await new UserProfilePage(page).verifyUtilizationMessage(message);
    await expect(banner).toBeVisible();
    await banner
      .getByRole(EligibilityUtilizationObjects.reservationDetailsButton.role, {
        name: EligibilityUtilizationObjects.reservationDetailsButton.name,
        exact: EligibilityUtilizationObjects.reservationDetailsButton.exact,
      })
      .click();
    await expect(page).toHaveURL(/\/app\/user-profile\/my-activities\/my-bookings\/view-booking\/\d+/);
    await expect(
      page
        .getByRole(EligibilityUtilizationObjects.bookingHeading.role, {
          name: EligibilityUtilizationObjects.bookingHeading.name,
        })
        .first()
    ).toBeVisible({ timeout: 90_000 });
  });

  test('SAK-340-05 MSG02 is shown for active MOH land booking', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveMohLandBooking;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify reservation status for an active MOH land booking');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.mohLandReserved;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-06 MSG03 is shown for active FA with active booking', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveFinancingApplication;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify status for an active financing application');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.financingInProgress;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-07 FA request details CTA redirects to the FA request details', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserActiveFinancingApplication;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify the application details CTA opens the FA request details');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.financingInProgress;
    const banner = await new UserProfilePage(page).verifyUtilizationMessage(message);
    await banner
      .getByRole(EligibilityUtilizationObjects.applicationDetailsButton.role, {
        name: EligibilityUtilizationObjects.applicationDetailsButton.name,
        exact: EligibilityUtilizationObjects.applicationDetailsButton.exact,
      })
      .click();
    await expect(page).toHaveURL(/\/app\/user-profile\/my-activities\/financial-applications\/view-detail\/\d+/);
    await expect(
      page.getByRole(EligibilityUtilizationObjects.applicationDetailsHeading.role, {
        name: EligibilityUtilizationObjects.applicationDetailsHeading.name,
        exact: EligibilityUtilizationObjects.applicationDetailsHeading.exact,
      })
    ).toBeVisible();
  });

  test('SAK-340-08 MSG04 is shown for signed REDF contract with active booking', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedRedfContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify status for a signed REDF contract with an active booking');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.redfContractSigned;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-09 MSG04 is shown for signed REDF contract with active FA', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedRedfContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify signed REDF contract status for a user with an active FA');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.redfContractSigned;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-10 MSG05 is shown for signed off-plan subsidy contract', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedOffplanSubsidyContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify status for a signed off-plan subsidy contract');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.offPlanContractSigned;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-11 Preview contract CTA opens the approved contract PDF for off-plan unit', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedOffplanSubsidyContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify the support contract CTA opens the approved PDF');
    const message = utilizationMessages.offPlanContractSigned;
    const banner = await new UserProfilePage(page).verifyUtilizationMessage(message);
    const pdfResponsePromise = page.context().waitForEvent('response', (response) => /application\/pdf/i.test(response.headers()['content-type'] ?? ''));
    await banner
      .getByRole(EligibilityUtilizationObjects.supportContractButton.role, {
        name: EligibilityUtilizationObjects.supportContractButton.name,
        exact: EligibilityUtilizationObjects.supportContractButton.exact,
      })
      .click();
    const contractDialog = page.getByRole(EligibilityUtilizationObjects.supportContractDialog.role);
    await expect(contractDialog).toBeVisible();
    await expect(contractDialog.getByText(EligibilityUtilizationObjects.supportContractDialogTitle)).toBeVisible();
    await expect(contractDialog.locator(EligibilityUtilizationObjects.contractPdfFrame)).toBeVisible();
    const pdfResponse = await pdfResponsePromise;
    expect(pdfResponse.ok()).toBeTruthy();
  });

  test('SAK-340-12 MSG06 is shown for signed MOH land subsidy contract', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedMohLandSubsidyContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify status for a signed MOH land subsidy contract');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    const message = utilizationMessages.mohLandContractSigned;
    await new UserProfilePage(page).verifyUtilizationMessage(message);
  });

  test('SAK-340-13 Preview contract CTA opens the approved contract PDF for MOH land', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserSignedMohLandSubsidyContract;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify the MOH land contract CTA opens the approved PDF');
    const message = utilizationMessages.mohLandContractSigned;
    const banner = await new UserProfilePage(page).verifyUtilizationMessage(message);
    const pdfResponsePromise = page.context().waitForEvent('response', (response) => /application\/pdf/i.test(response.headers()['content-type'] ?? ''));
    await banner
      .getByRole(EligibilityUtilizationObjects.supportContractButton.role, {
        name: EligibilityUtilizationObjects.supportContractButton.name,
        exact: EligibilityUtilizationObjects.supportContractButton.exact,
      })
      .click();
    const contractDialog = page.getByRole(EligibilityUtilizationObjects.supportContractDialog.role);
    await expect(contractDialog).toBeVisible();
    await expect(contractDialog.getByText(EligibilityUtilizationObjects.supportContractDialogTitle)).toBeVisible();
    await expect(contractDialog.locator(EligibilityUtilizationObjects.contractPdfFrame)).toBeVisible();
    const pdfResponse = await pdfResponsePromise;
    expect(pdfResponse.ok()).toBeTruthy();
  });

  test('SAK-340-14 Utilization status is not shown for non-eligible user', { annotation: [{ product: 'Account', type: 'non-critical' }] as any }, async ({ page }) => {
    await logStep('Step 00: Read test data');
    const app = new WebApp(page);
    const data = readServiceData();
    const environment = readEnvironments();
    const userId = data.sakaniUserNonEligible;
    const URL = environment.userPortalUrl;

    await logStep('Step 01: Open user portal and log in with Nafath');
    await app.loginPage.gotoHomePage(URL);
    await app.loginPage.acceptCookies();
    await app.loginPage.openLogin();
    await app.loginPage.loginWithNafath(userId);
    await app.loginPage.waitForNafathPromptToDisappear();
    await app.loginPage.continueNewUserPopup();
    await app.loginPage.handlePushNotificationPopup();

    await logStep('Step 02: Open profile management');
    await app.marketplaceLandingPage.openProfileManagement();
    await setEnglishLanguage(page);

    await logStep('Step 03: Verify no utilization status is shown for the non-eligible user');
    await expect(page).toHaveURL(/\/app\/user-profile\/dashboard\/overview/);
    await expect(
      page
        .getByRole(EligibilityUtilizationObjects.startServiceButton.role, {
          name: EligibilityUtilizationObjects.startServiceButton.name,
        })
        .first()
    ).toBeVisible({ timeout: 60_000 });
    const utilizationBanner = page.locator(EligibilityUtilizationObjects.banner).filter({
      hasText: EligibilityUtilizationObjects.utilizationStatus,
    });
    await expect(utilizationBanner).toHaveCount(0);
  });
});
