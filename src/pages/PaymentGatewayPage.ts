// @ts-nocheck
const { Page, expect } = require('@playwright/test');
import { PaymentGatewayObjects } from '@objects/PaymentGatewayObjects';
import { UnitBookingObjects } from '@objects/UnitBookingObjects';

export class PaymentGatewayPage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async click(locator) {
    await locator.click();
  }
  async check(locator) {
    await locator.check();
  }
  async fillCardDetails() {
    // const madaPaymentTitle = this.page.getByTitle(UnitBookingObjects.madaPaymentTitle.title);
    // await expect(madaPaymentTitle).toBeVisible({ timeout: 120000 });
    // await this.click(madaPaymentTitle);
    const continueToSavePaymentButton = this.page.getByXPath(UnitBookingObjects.continueToSavePaymentButton.xpath);
    await expect(continueToSavePaymentButton).toBeVisible({ timeout: 120000 });
    await this.click(continueToSavePaymentButton);

    const cardNumber = this.page.locator(PaymentGatewayObjects.cardNumberFrame).contentFrame().locator(PaymentGatewayObjects.cardNumberInput.xpath);
    await expect(cardNumber).toBeVisible({ timeout: 120000 });
    await cardNumber.fill('4464040000000007');

    const expiryDateInput = this.page.locator(PaymentGatewayObjects.expiryDateInput.xpath);
    await expiryDateInput.fill('10 / 52');

    const cardHolderNameInput = this.page.locator(PaymentGatewayObjects.cardHolderNameInput.xpath);
    await cardHolderNameInput.fill('cvv2');

    const cvvInput = this.page.locator(PaymentGatewayObjects.cvvFrame).contentFrame().locator(PaymentGatewayObjects.cvvInput.xpath);
    await cvvInput.fill('222');

    const payNowButton = this.page.getByRole(PaymentGatewayObjects.payNowButton.role, { name: PaymentGatewayObjects.payNowButton.name });
    await this.click(payNowButton);
  }
}
