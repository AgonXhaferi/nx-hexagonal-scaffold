import { v4 } from 'uuid';
import { CommandBus } from '@nestjs/cqrs';
import { Result } from 'oxide.ts';
import { z } from 'zod';

export type CommandProps<T> = Omit<T, 'id' | 'metadata'> &
  Partial<Pick<Command<T>, 'id' | 'metadata'>>;

type CommandMetadata = {
  readonly correlationId?: string;
  readonly causationId?: string;
  readonly userId?: string;
  readonly timestamp: number;
};

export class Command<T> {
  /**
   * Command id, in case if we want to save it
   * for auditing purposes and create a correlation/causation chain
   */
  readonly id: string;

  readonly metadata: CommandMetadata;

  private readonly _props: CommandProps<T>;

  constructor(props: CommandProps<T>, schema?: z.ZodTypeAny) {
    schema?.parse(props);
    this.id = props.id || v4();
    this.metadata = {
      correlationId: props?.metadata?.correlationId, //|| ctx.requestId,
      causationId: props?.metadata?.causationId,
      timestamp: props?.metadata?.timestamp || Date.now(),
      userId: props?.metadata?.userId,
    };
    this._props = {
      ...props,
    };
  }

  get props(): CommandProps<T> {
    return this._props;
  }

  async execute<T, E>(commandBus: CommandBus): Promise<Result<T, E>> {
    return commandBus.execute(this);
  }
}
