export interface EventEmitter {
  emit(event: any, ...values: any[]): boolean;

  emitAsync(event: any, ...values: any[]): Promise<any[]>;
}
