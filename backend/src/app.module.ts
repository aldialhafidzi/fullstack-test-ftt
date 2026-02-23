import { Module } from '@nestjs/common';
import { LeadsModule } from './leads/leads.module';
import { PrismaModule } from '../prisma/prisma.module';
import { CampaignsModule } from './campaigns/campaigns.module';
import { QueueModule } from './queue/queue.module';
import { SentimentsModule } from './sentiments/sentiments.module';

@Module({
  imports: [PrismaModule, LeadsModule, CampaignsModule, QueueModule, SentimentsModule]
})
export class AppModule {}
