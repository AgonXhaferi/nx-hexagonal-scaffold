import { HttpException } from '@nestjs/common/exceptions/http.exception';
import { NotFoundException } from '@nestjs/common';
import { BaseError } from '../base/error.base';

export interface NotFoundGenericMessage {
  entityName: string;
  entityId: string;
}

export class NotFoundError extends BaseError {
  constructor(props: NotFoundGenericMessage | string) {
    super();
    this.name = NotFoundError.name;
    if (typeof props === 'string') {
      this.message = props;
    } else {
      this.message = `Entity ${props.entityName} with ID ${props.entityId} was not found.`;
    }
  }

  mapToHttpException(): HttpException {
    return new NotFoundException(this.message);
  }
}
