import { BaseError } from '../base/error.base';
import { ConflictException, HttpException } from '@nestjs/common';

export class ConflictError extends BaseError {
  constructor(message: string) {
    super(message);
    this.name = ConflictError.name;
  }

  mapToHttpException(): HttpException {
    return new ConflictException(this.message);
  }
}
