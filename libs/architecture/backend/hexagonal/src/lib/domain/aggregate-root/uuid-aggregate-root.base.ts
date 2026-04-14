import { CreateDomainEntityOptionalIdProps } from '../domain-entity/base-create-domain-entity-optional-id.props';
import { AggregateRoot } from './aggregate-root.base';
import { UuidValueObject } from '../value-object';
import { v4 } from 'uuid';

export type PartialUuidAggregate<AggregateProps> = {
  id: UuidValueObject;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
  props: Partial<AggregateProps>;
};

export abstract class UuidAggregateRoot<EntityProps> extends AggregateRoot<
  UuidValueObject,
  EntityProps
> {
  protected declare _id: UuidValueObject;

  constructor({
    id,
    createdAt,
    updatedAt,
    props,
  }: CreateDomainEntityOptionalIdProps<UuidValueObject, EntityProps>) {
    super({
      id: id ?? new UuidValueObject(),
      createdAt: createdAt,
      updatedAt: updatedAt,
      props: props,
    });
  }

  static create<T, C extends UuidAggregateRoot<T>>(
    this: new (
      props: CreateDomainEntityOptionalIdProps<UuidValueObject, T>
    ) => C,
    data: {
      id?: UuidValueObject;
      updatedAt?: Date;
      createdAt?: Date;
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
