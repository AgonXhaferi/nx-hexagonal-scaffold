import { Mapper } from '@hex-scaffold/hexagonal';
import { PersonPersistenceEntity } from '../infrastructure/database/entity/person.persistence.entity';
import { PersonEntity } from '../domain/entity/person.entity';
import { PersonId } from '../domain/value-objects/person-id.value-object';

export class PersonMapper
  implements Mapper<PersonEntity, PersonPersistenceEntity>
{
  toPersistence(domain: PersonEntity): PersonPersistenceEntity {
    return {
      id: domain.id.value,
      firstName: domain.firstName,
      lastName: domain.lastName,
      email: domain.email,
      createdAt: domain.createdAt || new Date(),
      updatedAt: domain.updatedAt || new Date(),
    };
  }

  toDomain(record: PersonPersistenceEntity): PersonEntity {
    const id = new PersonId(record.id);

    return new PersonEntity({
      id,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      props: {
        firstName: record.firstName,
        lastName: record.lastName,
        email: record.email,
      },
    });
  }
  toResponse?(domainElement: PersonEntity): null {
    throw new Error('Method not implemented.');
  }
}
