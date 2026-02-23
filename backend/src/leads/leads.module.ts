import { Module } from '@nestjs/common';
import { LeadController } from './leads.controller';
import { LeadsService } from './leads.service';
import { SentimentsModule } from 'src/sentiments/sentiments.module';

@Module({
  imports: [SentimentsModule],
  providers: [LeadsService],
  exports: [LeadsService],
  controllers: [LeadController],
})

export class LeadsModule {}