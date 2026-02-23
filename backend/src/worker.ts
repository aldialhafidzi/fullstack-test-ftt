import { Worker } from 'bullmq';
import IORedis from 'ioredis';

const redis = new IORedis({
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
    maxRetriesPerRequest: null,
});

const worker = new Worker(
    'lead-queue',
    async (job) => {
        const { email } = job.data;

        console.log(`Lead received: ${email}`);
    },
    {
        connection: redis,
    },
);

worker.on('failed', (job, err) => {
    console.error(
        `Job ${job?.id} failed`,
        err.message,
    );
});

console.log('Worker running...');