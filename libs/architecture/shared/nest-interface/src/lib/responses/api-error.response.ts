export class ApiErrorResponse {
  readonly statusCode: number;
  readonly message: string;
  readonly error: string;
  readonly correlationId: string;
  readonly path?: string;
  readonly subErrors?: string[];
  readonly timestamp: Date;

  constructor(props: {
    statusCode: number;
    message: string;
    error: string;
    correlationId: string;
    path?: string;
    subErrors?: string[];
  }) {
    this.statusCode = props.statusCode;
    this.message = props.message;
    this.error = props.error;
    this.correlationId = props.correlationId;
    this.subErrors = props.subErrors;
    this.path = props.path;
    this.timestamp = new Date();
  }
}
