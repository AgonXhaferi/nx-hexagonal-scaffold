import { z } from 'zod';
import { Command, CommandProps } from '@hex-scaffold/hexagonal';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger, NotFoundException } from '@nestjs/common';
import { Err, Ok, Result } from 'oxide.ts';
import {
  PersonRepositoryPort,
  PersonRepositoryPortToken,
} from '../ports/person-repository-port';
import { PersonEntity } from '../../domain/entity/person.entity';

const CreatePersonCommandSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.email(),
});

type CreatePersonCommandProps = z.infer<typeof CreatePersonCommandSchema>;

export class CreatePersonCommand extends Command<CreatePersonCommandProps> {
  constructor(props: CommandProps<CreatePersonCommandProps>) {
    super(props, CreatePersonCommandSchema);
  }
}

@CommandHandler(CreatePersonCommand)
export class CreatePersonCommandHandler
  implements ICommandHandler<CreatePersonCommand>
{
  private readonly logger = new Logger(CreatePersonCommandHandler.name);

  constructor(
    @Inject(PersonRepositoryPortToken)
    private readonly personRepository: PersonRepositoryPort,
  ) {}

  async execute(command: CreatePersonCommand): Promise<Result<string, Error>> {
    try {
      const { email, firstName, lastName } = command.props;

      const existingPerson = await this.personRepository.findByEmail(email);

      if (existingPerson) {
        this.logger.error(`Person with email ${email} already exists`);

        return Err(
          new NotFoundException('Person with this email already exists'),
        );
      }

      const person = PersonEntity.create({ email, firstName, lastName });

      const id = await this.personRepository.create(person);

      return Ok(id.value);
    } catch (error) {
      this.logger.error('Error creating person', error);
      return Err(new Error('Failed to create person'));
    }
  }
}
