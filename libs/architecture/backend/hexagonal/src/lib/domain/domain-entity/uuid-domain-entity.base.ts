import { DomainEntity } from './domain-entity.base';
import { CreateDomainEntityOptionalIdProps } from './base-create-domain-entity-optional-id.props';
import { UuidValueObject } from '../value-object';
import { v4 } from 'uuid';

export type PartialUuidEntity<EntityProps> = {
  id: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
  props: Partial<EntityProps>;
};

export abstract class UuidDomainEntity<EntityProps> extends DomainEntity<
  UuidValueObject,
  EntityProps
> {
  protected declare _id: UuidValueObject;

  constructor({
    id,
    createdAt,
    updatedAt,
    deletedAt,
    props,
  }: CreateDomainEntityOptionalIdProps<UuidValueObject, EntityProps>) {
    super({
      id: id ?? new UuidValueObject(),
      createdAt: createdAt,
      updatedAt: updatedAt,
      deletedAt: deletedAt,
      props: props,
    });
  }

  static create<T, C extends UuidDomainEntity<T>>(
    this: new (
      props: CreateDomainEntityOptionalIdProps<UuidValueObject, T>
    ) => C,
    data: {
      id?: UuidValueObject;
      createdAt?: Date;
      updatedAt?: Date;
      deletedAt?: Date | null;
    } & T
  ): C {
    const { id, createdAt, updatedAt, deletedAt, ...propsWithoutId } = data;

    return new this({
      id: id ?? new UuidValueObject(v4()),
      createdAt: createdAt,
      updatedAt: updatedAt,
      deletedAt: deletedAt,
      props: { ...(propsWithoutId as T) },
    });
  }
}
