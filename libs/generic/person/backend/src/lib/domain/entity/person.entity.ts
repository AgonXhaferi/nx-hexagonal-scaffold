import { AggregateRoot } from '@hex-scaffold/hexagonal'; // Assuming you have this base class
import { Err, Ok, Result } from 'oxide.ts';
import { PersonId } from '../value-objects/person-id.value-object';

export interface PersonProps {
  firstName: string;
  lastName: string;
  email: string;
}

export interface CreatePersonProps {
  firstName: string;
  lastName: string;
  email: string;
}

export class PersonEntity extends AggregateRoot<PersonId, PersonProps> {
  protected _id!: PersonId;

  get firstName(): string {
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  get email(): string {
    return this.props.email;
  }

  validate(): void {
    if (!this.props.email.includes('@')) {
      throw new Error('Invalid email format');
    }
  }

  static create(props: CreatePersonProps): PersonEntity {
    const id = PersonId.createUnique();
    const createdAt = new Date();
    const updatedAt = createdAt;

    const person = new PersonEntity({
      id,
      createdAt,
      updatedAt,
      props: {
        firstName: props.firstName,
        lastName: props.lastName,
        email: props.email,
      },
    });

    person.validate();
    return person;
  }

  modifyDetails(props: {
    firstName?: string;
    lastName?: string;
  }): Result<boolean, Error> {
    if (props.firstName) this.props.firstName = props.firstName;
    if (props.lastName) this.props.lastName = props.lastName;

    try {
      this.validate();
      return Ok(true);
    } catch (error) {
      return Err(error as Error);
    }
  }

  changeEmail(newEmail: string): Result<boolean, Error> {
    if (this.props.email === newEmail) {
      return Err(
        new Error('New email cannot be the same as the current email.'),
      );
    }

    this.props.email = newEmail;

    try {
      this.validate();
      return Ok(true);
    } catch (error) {
      return Err(error as Error);
    }
  }
}
