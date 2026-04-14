import { BadRequestException, HttpException } from '@nestjs/common';
import { BaseError } from '../base/error.base';

export class BadRequestError extends BaseError {
  constructor(message: string) {
    super(message);
    this.name = BadRequestError.name;
  }

  mapToHttpException(): HttpException {
    return new BadRequestException(this.message);
  }
}
