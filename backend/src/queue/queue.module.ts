import { Global, Module } from '@nestjs/common';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const redis = new IORedis({
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
});

export const leadQueue = new Queue('lead-queue', {
  connection: redis,
});

@Global()
@Module({
  providers: [
    {
      provide: 'LEAD_QUEUE',
      useValue: leadQueue,
    },
  ],
  exports: ['LEAD_QUEUE'],
})
export class QueueModule {}