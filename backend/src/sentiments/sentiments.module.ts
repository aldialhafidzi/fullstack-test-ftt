import { Module } from '@nestjs/common';
import { SentimentsController } from './sentiments.controller';
import { SentimentsService } from './sentiments.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [SentimentsController],
  providers: [SentimentsService],
  exports: [SentimentsService],
})
export class SentimentsModule { }
