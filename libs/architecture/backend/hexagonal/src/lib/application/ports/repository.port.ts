import {DomainEntity, IdValueObject} from '../../domain';

export interface RepositoryPort<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ID extends IdValueObject<any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  DE extends DomainEntity<ID, any>
> {
  create(entity: DE): Promise<ID>;

  createMany(entities: DE[]): Promise<any>;

  findOneById(id: ID): Promise<DE>;

  findAll(): Promise<DE[]>;

  delete(id: ID): Promise<boolean>;
}
