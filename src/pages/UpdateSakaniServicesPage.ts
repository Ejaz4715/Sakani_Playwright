import { Page } from '@playwright/test';
import { CommonMethods } from '@pages/utils/CommonMethods';
import { UpdateSakaniServicesObjects } from '@objects/UpdateSakaniServicesObjects';


export class UpdateSakaniServicesPage {
    page: Page;
    defaultTimeout: number | undefined;

    readonly commonMethod: CommonMethods;

    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethods(page);
    }
    async gotoHomePage(url: string) {
        await this.page.goto(url);
    }
    async fillEmail(email: string) {
        await this.commonMethod.fill(UpdateSakaniServicesObjects.emailInputfield, email);
    }
    async fillPassword(password: string) {
        await this.commonMethod.fill(UpdateSakaniServicesObjects.passwordInputfield, password);
    }
    async clickOnSigninButton() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.singInButton);
    }
    async selectSakani() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.sakaniOption);
    }
    async clickOnPagesFromSideMenu() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.pagesSideMenuButton);
    }
    async selectService() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.eligibilityService);
    }
    async configureServiceIntroduction() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.serviceIntroduction);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.paymentChannelsToggle);
        await this.commonMethod.clickIfAriaNotChecked(UpdateSakaniServicesObjects.serviceCostToggle);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.serviceLanguagesToggle);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.servicePostSmsToggle);
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.requiredDocumentationButton);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.requiredDocumentationToggle);
        await this.page.waitForTimeout(3000)
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.backIconButton);
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.termsAndConditionsButton);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.termsAndConditionsToggle);
        await this.page.waitForTimeout(3000)
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.backIconButton);
        await this.page.waitForTimeout(3000)
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.backIconButton);
    }
    async configureRelatedServices() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.relatedServices);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.relatedServicesToggle);
        await this.page.waitForTimeout(3000)
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.backIconButton);
    }
    async configureServiceRating() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.serviceRating);
        await this.commonMethod.clickIfAriaChecked(UpdateSakaniServicesObjects.serviceRatingToggle);
        await this.commonMethod.clickIfAriaNotChecked(UpdateSakaniServicesObjects.launchDateToggle);
        await this.page.waitForTimeout(3000)
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.backIconButton);
    }
    async clickOnSaveButton(): Promise<boolean> {
        const saveButton = this.commonMethod.getLocator(UpdateSakaniServicesObjects.saveButton);
        if (await saveButton.isDisabled()) {
            return false;
        }

        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.saveButton);
        return true;
    }
     async verifyTheChangesAreSaved() {
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.savedChanges);
    }
    //User
     async hoverOnServices() {
        await this.commonMethod.hoverElement(UpdateSakaniServicesObjects.servicesButton);
    }
     async clickOnCheckEligibilityService() {
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.eligibilityCheckService);
    }
     async verifyServiceRatingIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.serviceRatingSection);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.serviceRatingSection);
    }
     async verifyLaunchDateIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.launchDateSection);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.launchDateSection);
    }
     async verifyPaymentChannelsIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.paymentChannels);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.paymentChannels);
    }
     async verifyServiceCostIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.serviceCost);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.serviceCost);
    }
     async verifyPostServiceSmsIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.servicePostSms);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.servicePostSms);
    }
     async verifyPostServiceLanguageIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.serviceLanguages);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.serviceLanguages);
    }
     async verifyTermsAndConditionsWithRequiredDocumentsArePresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.termsAndConditionsTab);
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.termsAndConditionsTab);
        await this.commonMethod.verifyIsSelected(UpdateSakaniServicesObjects.termsAndConditionsTab);
        await this.commonMethod.clickElement(UpdateSakaniServicesObjects.requiredDocumentationTab);
        await this.commonMethod.verifyIsSelected(UpdateSakaniServicesObjects.requiredDocumentationTab);
    }
     async verifyRelatedServicesIsPresent() {
        await this.commonMethod.scrollToElement(UpdateSakaniServicesObjects.relatedServiceSection);
        await this.commonMethod.verifyElementVisible(UpdateSakaniServicesObjects.relatedServiceSection);
    }

}