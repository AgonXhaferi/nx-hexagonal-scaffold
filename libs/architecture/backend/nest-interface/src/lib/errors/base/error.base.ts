import { HttpException } from '@nestjs/common/exceptions/http.exception';

export abstract class BaseError extends Error {
  constructor(message?: string) {
    super(message);
    const actualProto = new.target.prototype;
    Object.setPrototypeOf(this, actualProto);
  }

  public abstract mapToHttpException(): HttpException;
}
