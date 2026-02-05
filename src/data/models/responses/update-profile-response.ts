import {BaseResponse} from './base-response';

export class UpdateProfileResponse extends BaseResponse<{}> {
  constructor(response: UpdateProfileResponse) {
    super(response.status, response.message, response.data);
  }
}
