import { Module, Provider } from '@nestjs/common';
import { PersonController } from './interface/person.controller';
import { CreatePersonCommandHandler } from './application/commands/create-person.command';
import { InMemoryPersonRepository } from './infrastructure/database/adapter/in-memory-person.repository.adapter';
import { PersonMapper } from './mapper/person.mapper';
import { PersonRepositoryPortToken } from './application/ports/person-repository-port';
import { CqrsModule } from '@nestjs/cqrs';

const controllers = [PersonController];

const commandHandlers = [CreatePersonCommandHandler];
const adapters: Provider[] = [
  {
    provide: PersonRepositoryPortToken,
    useClass: InMemoryPersonRepository,
  },
];

const mappers = [PersonMapper];

@Module({
  imports: [CqrsModule],
  controllers: [...controllers],
  providers: [...commandHandlers, ...adapters, ...mappers],
  exports: [],
})
export class PersonBackendModule {}
