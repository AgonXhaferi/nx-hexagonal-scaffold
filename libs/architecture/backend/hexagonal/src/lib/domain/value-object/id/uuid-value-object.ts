import { v4 } from 'uuid';
import { IdValueObject } from './id-value-object';
import { DomainPrimitive } from '../domain.primitive.type';
import { GuardCheck } from '../../../helpers';
import { ArgumentInvalidException } from '../../../exceptions';

export class UuidValueObject extends IdValueObject<string> {
  constructor(id?: string) {
    super({ value: id ?? v4() });
  }

  get value(): string {
    return this.props.value;
  }

  static generate(): UuidValueObject {
    return new UuidValueObject();
  }

  protected override validate(props: DomainPrimitive<string>): void {
    if (!GuardCheck.isUUID(props.value)) {
      throw new ArgumentInvalidException('The ID must be an UUID.');
    }
  }
}
