import { Injectable } from '@nestjs/common';
import { PersonId } from '../../../domain/value-objects/person-id.value-object';
import { PersonRepositoryPort } from '../../../application/ports/person-repository-port';
import { PersonPersistenceEntity } from '../entity/person.persistence.entity';
import { PersonEntity } from '../../../domain/entity/person.entity';
import { PersonMapper } from '../../../mapper/person.mapper';

@Injectable()
export class InMemoryPersonRepository implements PersonRepositoryPort {
  constructor(private readonly personMapper: PersonMapper) {}

  private readonly database = new Map<string, PersonPersistenceEntity>();

  async create(entity: PersonEntity): Promise<PersonId> {
    const persistenceEntity = this.personMapper.toPersistence(entity);
    this.database.set(persistenceEntity.id, persistenceEntity);
    return entity.id;
  }

  async createMany(entities: PersonEntity[]): Promise<PersonId[]> {
    const ids: PersonId[] = [];
    for (const entity of entities) {
      await this.create(entity);
      ids.push(entity.id);
    }
    return ids;
  }

  async findOneById(id: PersonId): Promise<PersonEntity> {
    const record = this.database.get(id.value);
    if (!record) {
      throw new Error(`Person with ID ${id.value} not found`);
    }
    return this.personMapper.toDomain(record);
  }

  async findAll(): Promise<PersonEntity[]> {
    const records = Array.from(this.database.values());
    return records.map(this.personMapper.toDomain);
  }

  async delete(id: PersonId): Promise<boolean> {
    return this.database.delete(id.value);
  }

  async findByEmail(email: string): Promise<PersonEntity | null> {
    const records = Array.from(this.database.values());
    const record = records.find((r) => r.email === email);

    if (!record) {
      return null;
    }

    return this.personMapper.toDomain(record);
  }
}
