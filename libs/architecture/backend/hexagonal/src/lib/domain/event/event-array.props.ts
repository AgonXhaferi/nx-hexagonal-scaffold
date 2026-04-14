import { EventMetadata } from './event-metadata.type';

export type EventArrayProps<T, AggregateID> = Omit<T, 'id' | 'metadata'> & {
  data: T[];
  aggregateId: AggregateID;
  metadata?: EventMetadata;
};
