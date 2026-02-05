import {BaseResponse} from './base-response';

export class ForgotPasswordResponse extends BaseResponse<{}> {
  constructor(response: ForgotPasswordResponse) {
    super(response.status, response.message, response.data);
  }
}
