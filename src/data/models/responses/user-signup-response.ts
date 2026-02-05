import {BaseResponse} from './base-response';
export class UserSignupResponse extends BaseResponse<any> {
  constructor(response: UserSignupResponse) {
    super(response.status, response.message, response.data);
  }
}
