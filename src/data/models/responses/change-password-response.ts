import {BaseResponse} from './base-response';

export class ChangePasswordResponse extends BaseResponse<{}> {
  constructor(response: ChangePasswordResponse) {
    super(response.status, response.message, response.data);
  }
}
