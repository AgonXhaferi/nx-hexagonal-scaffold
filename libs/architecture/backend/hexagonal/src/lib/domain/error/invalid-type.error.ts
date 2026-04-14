
export class InvalidTypeError extends Error {
  constructor(message?: string) {
    super(message ?? 'Invalid type error.');
  }
}

export class InvalidUUIDError extends InvalidTypeError {
  constructor(typeName: string) {
    super(`Invalid type [${typeName}] expected to be of type UUID.`);
  }
}
