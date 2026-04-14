import { UuidValueObject } from '@hex-scaffold/hexagonal';

export class PersonId extends UuidValueObject {
  static createUnique(): PersonId {
    return new PersonId();
  }
}
