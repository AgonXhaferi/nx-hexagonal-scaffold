import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NestInterfaceModule } from '@hex-scaffold/nest-interface';
import { PersonBackendModule } from '@hex-scaffold/person-backend';

@Module({
  imports: [NestInterfaceModule, PersonBackendModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
