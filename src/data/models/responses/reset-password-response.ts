import {BaseResponse} from './base-response';

export class ResetPasswordResponse extends BaseResponse<any> {
  constructor(response: ResetPasswordResponse) {
    super(response.status, response.message, response.data);
  }
}
