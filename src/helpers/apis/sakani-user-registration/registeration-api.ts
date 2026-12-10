import { APIResponse } from '@playwright/test';
import { BaseApi } from '@helpers/apis/base/base-api';
import * as fs from 'fs';
import * as path from 'path';

export class RegistrationApi extends BaseApi {
  /**
   * Read/write payload json files
   * @param relativePath
   * @returns - api response
   */
  readJson(fileName: string): Record<string, any> {
    const fullPath = path.resolve(process.cwd(), 'src/helpers/apis/data/payload/user-registeration', fileName);
    return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  }

  /**
   * 1. Generate the recpatcha token for the parsed national id
   * @param nationalId
   * @returns - api response
   */
  async generateCaptchaToken(nationalId: string): Promise<APIResponse> {
    const payload = this.readJson('grecaptcha.json');
    payload.data.attributes.identifier = nationalId;
    return this.post('/captchaApi/grecaptcha/validate', payload);
  }

  /**
   * 2. Generate request id for nafath
   * @param nationalId
   * @param recaptchaToken - generated in previous api call
   * @returns - api response
   */
  async generateRequestId(nationalId: string, recaptchaToken: string): Promise<APIResponse> {
    const payload = this.readJson('iam-request.json');
    payload.data.attributes.national_id_number = nationalId;
    payload.recaptcha_auth_token = recaptchaToken;
    return this.post('/authApi/api/v4/iam', payload);
  }

  /**
   * 3. Get the nafath IAM token
   * @param recaptchaToken
   * @param transactionId - generated in previous api call
   * @param nationalId
   * @returns - api response
   */
  async getIAMToken(nationalId: string, recaptchaToken: string, requestId: String): Promise<APIResponse> {
    const payload = this.readJson('iam-check.json');
    payload.data.attributes.national_id_number = nationalId;
    payload.recaptcha_auth_token = recaptchaToken;
    const endpoint = `/sakani-queries-service/cqrs-res?topic=iam_send_request.completed&request_id=${requestId}`;
    return this.post(endpoint, payload);
  }

  /**
   * 4. Check the IAM token for completion
   * @param recaptchaToken
   * @param transactionId - IAM token
   * @param nationalId
   * @returns - api response
   */
  async checkIam(nationalId: string, recaptchaToken: string, transactionId: string): Promise<APIResponse> {
    const payload = this.readJson('iam-check.json');
    payload.data.attributes.national_id_number = nationalId;
    payload.data.attributes.transaction_id = transactionId;
    payload.recaptcha_auth_token = recaptchaToken;
    return this.post('/authApi/api/v4/iam/check', payload);
  }

  /**
   * 5. Provide phone numbr and email to the user
   * @param recaptchaToken
   * @param email - random email should not be already existing
   * @param phoneNumber - random phone number should not be already existing
   * @returns - api response- api response
   */
  async verifyPhoneAndEmail(recaptchaToken: string, email: string, phoneNumber: string): Promise<APIResponse> {
    const payload = this.readJson('verify-uniq-resource.json');
    payload.data.attributes.email_address = email;
    payload.data.attributes.phone_number = phoneNumber;
    payload.recaptcha_auth_token = recaptchaToken;
    return this.post('/authApi/api/v4/beneficiary_registration/verify_uniq_resource', payload);
  }

  /**
   * 6. Get the UUID for OTP on the phone number
   * @param recaptchaToken
   * @param iamToken - transaction id
   * @param phoneNumber
   * @param nationalId
   * @returns - api response
   */
  async getOTPuuid(recaptchaToken: string, iamToken: string, phoneNumber = '+966555783748', nationalId: string): Promise<APIResponse> {
    const payload = this.readJson('otp-request.json');
    payload.data.attributes.user_identity_number = nationalId;
    payload.data.attributes.iam_token = iamToken;
    payload.data.attributes.phone_number = phoneNumber;
    payload.recaptcha_auth_token = recaptchaToken;
    return this.post('/authApi/api/v4/otp/request', payload);
  }

  /**
   * 7. Validate the OTP
   * @param recaptchaToken
   * @param otp - 1234
   * @param id
   * @param nationalId
   * @returns
   */
  async validateOTP(recaptchaToken: string, otp: string, id: string, nationalId: string): Promise<APIResponse> {
    const payload = this.readJson('otp-validate.json');
    payload.data.attributes.user_identity_number = nationalId;
    payload.data.attributes.otp = otp;
    payload.data.attributes.id = id;
    payload.recaptcha_auth_token = recaptchaToken;
    return this.post('/authApi/api/v4/otp/validate', payload);
  }

  /**
   * 8. Register the user with OTP
   * @param iamToken
   * @param otpUuid
   * @param email
   * @param phoneNumber
   * @returns
   */
  async register(iamToken: string, otpUuid: string, email: string, phoneNumber: string): Promise<APIResponse> {
    const payload = this.readJson('register.json.json');
    payload.data.attributes.email = email;
    payload.data.attributes.phone_number = phoneNumber;
    payload.data.attributes.otp_uuid = otpUuid;
    payload.iam_token = iamToken;
    return this.post('/authApi/api/v4/iam/register', payload);
  }

  /**
   * 9. Accept new user terms and conditions
   * @param authToken
   * @returns
   */
  async acceptTerms(authToken: string): Promise<APIResponse> {
    return this.post('/authApi/api/v4/terms_and_conditions/accept', undefined, {
      authentication: authToken,
    });
  }
}
