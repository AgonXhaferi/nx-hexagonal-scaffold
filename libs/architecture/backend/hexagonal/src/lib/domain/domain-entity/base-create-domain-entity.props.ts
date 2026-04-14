import { ValueObject } from '../value-object';

export interface CreateDomainEntityProps<ID extends ValueObject<unknown>, T> {
  id: ID;
  props: T;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}
