import { QueryBus } from '@nestjs/cqrs';
import { Result } from 'oxide.ts';
import { z } from 'zod';

export type QueryProps<T> = Omit<T, 'metadata'> &
    Partial<Pick<Query<T>, 'metadata'>>;

type QueryMetadata = {
    readonly userId?: string;
    readonly timestamp: number;
};

export abstract class Query<T> {
    readonly metadata: QueryMetadata;

    private readonly _props: QueryProps<T>;

    protected constructor(props: QueryProps<T>, schema: z.ZodTypeAny) {
        schema.parse(props);
        this.metadata = {
            timestamp: props?.metadata?.timestamp || Date.now(),
            userId: props?.metadata?.userId,
        };
        this._props = {
            ...props,
        };
    }

    execute<T, E>(queryBus: QueryBus): Promise<Result<T, E>> {
        return queryBus.execute(this);
    }

    get props(): QueryProps<T> {
        return this._props;
    }
}
