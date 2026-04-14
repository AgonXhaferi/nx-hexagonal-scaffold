import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Logger, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { match } from 'oxide.ts';
import { CreatePersonRequest, personRoutes } from '@hex-scaffold/person-shared';
import { CreatePersonCommand } from '../application/commands/create-person.command';

@ApiTags('Persons')
@Controller({
  version: personRoutes.version,
  path: personRoutes.root,
})
export class PersonController {
  protected readonly logger: Logger = new Logger(PersonController.name);

  constructor(private readonly _commandBus: CommandBus) {}

  @Post()
  async create(@Body() createPersonRequest: CreatePersonRequest) {
    const result = await new CreatePersonCommand({
      firstName: createPersonRequest.firstName,
      lastName: createPersonRequest.lastName,
      email: createPersonRequest.email,
    }).execute<string, Error>(this._commandBus);

    return match(result, {
      Ok: (id) => {
        this.logger.debug(`Person created successfully with ID: ${id}`);
        return { id };
      },
      Err: (err) => {
        this.logger.error(`Failed to create person: ${err.message}`);
        throw err;
      },
    });
  }
}
