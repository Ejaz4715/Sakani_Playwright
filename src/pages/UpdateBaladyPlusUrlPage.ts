import { Page } from '@playwright/test';
import { CommonMethods } from '@pages/utils/CommonMethods';
import { UpdateBaladyPlusUrlObjects } from '@objects/UpdateBaladyPlusUrlObjects';


export class UpdateBaladyPlusUrlPage {
    page: Page;
    defaultTimeout: number | undefined;

    readonly commonMethod: CommonMethods;

    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethods(page);
    }

     async clickOnSearchButton() {
        await this.commonMethod.clickElement(UpdateBaladyPlusUrlObjects.searchButton);
    }
     async verifyViewLocationButtonIsPresent() {
        await this.commonMethod.scrollToElement(UpdateBaladyPlusUrlObjects.getDirectionButton);
        await this.commonMethod.verifyElementVisible(UpdateBaladyPlusUrlObjects.getDirectionButton);
    }
     async verifyMapPreviewIsPresent() {
        await this.commonMethod.scrollToElement(UpdateBaladyPlusUrlObjects.previewMap);
        await this.commonMethod.verifySoftElementVisible(UpdateBaladyPlusUrlObjects.previewMap);
    }
     async clickOnGetDirectionButton() {
        await this.commonMethod.scrollToElement(UpdateBaladyPlusUrlObjects.getDirectionButton);
        await this.commonMethod.clickElement(UpdateBaladyPlusUrlObjects.getDirectionButton);
    }
     async verifyUserNavigateToDownloadAppPage(page: Page) {
        const popupCommonMethod = new CommonMethods(page);
        await popupCommonMethod.verifyElementVisible(UpdateBaladyPlusUrlObjects.openBaladyPlusAppButton);
    }
}