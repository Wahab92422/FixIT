import {UserDto} from '../../models/dtos';
import {BaseResponse} from './base-response';

export class UserLoginResponse extends BaseResponse<UserDto> {
  constructor(response: UserLoginResponse) {
    super(response.status, response.message, response.data);
  }
}
