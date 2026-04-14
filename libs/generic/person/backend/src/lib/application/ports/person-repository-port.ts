import { RepositoryPort, UuidValueObject } from '@hex-scaffold/hexagonal';
import { PersonEntity } from '../../domain/entity/person.entity';

export const PersonRepositoryPortToken = Symbol('PersonRepositoryPort');

export interface PersonRepositoryPort
  extends RepositoryPort<UuidValueObject, PersonEntity> {
  findByEmail(email: string): Promise<PersonEntity | null>;
}
