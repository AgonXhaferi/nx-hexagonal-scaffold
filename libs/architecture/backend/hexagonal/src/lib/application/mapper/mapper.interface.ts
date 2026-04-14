export interface Mapper<
  DomainEntity extends object | object[],
  PersistenceEntity extends object,
  Response extends object | null = null
> {
  toPersistence(domainElement: DomainEntity): PersistenceEntity;

  toDomain(persistenceEntity: PersistenceEntity): DomainEntity;

  toResponse?(domainElement: DomainEntity): Response;
}
