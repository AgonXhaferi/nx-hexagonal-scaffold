import { BadRequestException, HttpException } from '@nestjs/common';
import { BaseError } from '../base/error.base';
import { LocalizationData } from '../../localization';

export class UnauthorizedError extends BaseError {
  constructor(message: string, localization?: LocalizationData) {
    super(message, localization);
    this.name = UnauthorizedError.name;
  }

  mapToHttpException(): HttpException {
    return new BadRequestException(this.message);
  }
}
