import { expect, test } from '@playwright/test';
import { RegistrationApi } from '@helpers/apis/sakani-user-registration/registeration-api';
import { DataHelper } from '@helpers/DataHelper';

test.describe('Sakani STG - User Registration', () => {
  const userID = '130012878';
  let recaptcha_auth_token = '';
  let request_id = '';
  let transaction_id = '';

  test('generate captcha token', async ({ request }) => {
    const api = new RegistrationApi(request);

    const captchaRes = await api.generateCaptchaToken(userID);
    expect(captchaRes.status()).toBe(200);

    const captchaBody = await captchaRes.json();
    recaptcha_auth_token = captchaBody.data.attributes.recaptcha_auth_token;

    expect(recaptcha_auth_token).toBeTruthy();
    console.log(recaptcha_auth_token);
  });

  test('generate request id', async ({ request }) => {
    const api = new RegistrationApi(request);

    const captchaRes = await api.generateRequestId(userID, recaptcha_auth_token);
    expect(captchaRes.status()).toBe(202);

    const captchaBody = await captchaRes.json();
    request_id = captchaBody.data.request_id;
    expect(request_id).toBeTruthy();

    console.log(request_id);
  });

  test('Get the IAM token', async ({ request }) => {
    const api = new RegistrationApi(request);

    const captchaRes = await api.getIAMToken(userID, recaptcha_auth_token, request_id);
    expect(captchaRes.status()).toBe(200);

    const captchaBody = await captchaRes.json();
    transaction_id = captchaBody.data.transId;
    expect(transaction_id).toBeTruthy();

    console.log(transaction_id);
  });

  // test('Check IAM request completion', async ({ request }) => {
  //     const api = new RegistrationApi(request);

  //     const captchaRes = await api.checkIam(userID, recaptcha_auth_token, transaction_id);
  //     expect(captchaRes.status()).toBe(200);

  //     const captchaBody = await captchaRes.json();
  //     transaction_id = captchaBody.data.transId;
  //     expect(transaction_id).toBeTruthy();

  //     console.log(transaction_id);
  // });
});
