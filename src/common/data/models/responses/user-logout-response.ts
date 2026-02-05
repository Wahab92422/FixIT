import {BaseResponse} from './base-response';

export class UserLogoutResponse extends BaseResponse<{}> {
  constructor(response: UserLogoutResponse) {
    super(response.status, response.message, response.data);
  }
}
