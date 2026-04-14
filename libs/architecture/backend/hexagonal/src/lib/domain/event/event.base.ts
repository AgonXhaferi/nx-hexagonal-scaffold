import { GuardCheck } from '../../helpers';
import { EventProps } from './event.props';
import { v7 } from 'uuid';
import { EventMetadata } from './event-metadata.type';

export abstract class Event<AggregateID> {
  public readonly id: string;

  /** Aggregate ID where types event occurred */
  public readonly aggregateId: AggregateID;

  public readonly metadata: EventMetadata;

  constructor(props: EventProps<any, AggregateID>) {
    if (GuardCheck.isEmpty(props)) {
      throw new Error('DomainEvent props should not be empty');
    }
    this.id = v7();
    this.aggregateId = props.aggregateId;
    this.metadata = {
      correlationId: props?.metadata?.correlationId, // || RequestContextService.getRequestId(),
      causationId: props?.metadata?.causationId,
      timestamp: props?.metadata?.timestamp || Date.now(),
      userId: props?.metadata?.userId,
    };
  }
}

export abstract class DomainEvent<AggregateID> extends Event<AggregateID> {}

export abstract class IntegrationEvent<
  AggregateID
> extends Event<AggregateID> {}
