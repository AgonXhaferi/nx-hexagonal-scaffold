import { Logger } from '@nestjs/common';
import { ICommand } from '@nestjs/cqrs';
import { Result } from 'oxide.ts';


export abstract class BaseCommandHandler<COMMAND extends ICommand, RESULT> {
  protected abstract readonly logger: Logger;


  async execute(command: COMMAND): Promise<Result<RESULT, Error>> {
    this.logger.debug(
      `Running command handler with command ${command.constructor.name}: ${JSON.stringify(command)}`
    );

    try {
      const result = await this.executeCommand(command);

      this.logger.debug(
        `Finished command handler with result: ${JSON.stringify(result)}`
      );

      return result;
    } catch (error) {
      this.logger.error(`Command handler failed: ${error.message}`);
      throw error;
    }
  }

  abstract executeCommand(command: COMMAND): Promise<Result<RESULT, Error>>;
}
