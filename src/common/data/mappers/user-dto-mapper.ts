import {User} from '../models/domain';
import {UserDto} from '../models/dtos';
import {DomainMapper} from './domain-mapper';

export class UserDtoMapper extends DomainMapper<UserDto, User> {
  mapToDomainModel = (model: UserDto): User => {
    return {
      id: this.domainSafeValue(model?.id),
      name: this.domainSafeValue(model?.name),
      email: this.domainSafeValue(model?.email),
      username: this.domainSafeValue(model?.username),
      role: this.domainSafeValue(model?.role),
      status: this.domainSafeValue(model?.status),
      isReset: this.domainSafeValue(model?.isReset),
      createdAt: this.domainSafeValue(model?.createdAt),
      resetToken: this.domainSafeValue(model?.resetToken),
      resetTokenExpiry: this.domainSafeValue(model?.resetTokenExpiry),
      lastLogin: this.domainSafeValue(model?.lastLogin),

      accessToken: this.domainSafeValue(model?.accessToken),
      refreshToken: this.domainSafeValue(model?.refreshToken),
    };
  };

  mapToDomainList = (list?: Array<UserDto>): Array<User> =>
    list?.map(this.mapToDomainModel) ?? [];
}
