import { Page } from '@playwright/test';
import { CommonMethods } from '@pages/utils/CommonMethods';
import { NotificationsDeveloperIntegrationServicesObjects } from '@objects/NotificationsDeveloperIntegrationServicesObjects';

export class NotificationsDeveloperIntegrationServicesPage {
    page: Page;
    defaultTimeout: number | undefined;

    readonly commonMethod: CommonMethods;

    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethods(page);
    }

     async clickOnSearchButton() {
        // await this.commonMethod.clickElement(NotificationsDeveloperIntegrationServicesObjects.);
    }
}