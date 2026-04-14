import { DomainEntity } from '../domain-entity';
import { DomainEvent } from '../event';
import { DomainLogger } from '../domain-logger.interface';
import { EventEmitter } from '../event-emitter.interface';
import { IdValueObject } from '../value-object';

export abstract class AggregateRoot<
  ID extends IdValueObject<unknown>,
  EntityProps
> extends DomainEntity<ID, EntityProps> {
  private _domainEvents: DomainEvent<ID>[] = [];

  get domainEvents(): DomainEvent<ID>[] {
    return this._domainEvents;
  }

  public clearEvents(): void {
    this._domainEvents = [];
  }

  public async publishEvents(
    logger: DomainLogger,
    eventEmitter: EventEmitter
  ): Promise<void> {
    await Promise.all(
      this.domainEvents.map(async (event) => {
        logger.debug(
          `"${event.constructor.name}" event published for aggregate ${this.constructor.name} : ${this.id}`
        );
        return eventEmitter.emitAsync(event.constructor.name, event);
      })
    );
    this.clearEvents();
  }

  protected addEvent(domainEvent: DomainEvent<ID>): void {
    this._domainEvents.push(domainEvent);
  }
}
