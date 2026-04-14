import { EventMetadata } from './event-metadata.type';

export type EventProps<T, AggregateID> = Omit<T, 'id' | 'metadata'> & {
  aggregateId: AggregateID;
  metadata?: EventMetadata;
};
