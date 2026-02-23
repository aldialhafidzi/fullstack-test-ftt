import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
})

const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Seeding database...');

    const campaigns = await prisma.campaign.createManyAndReturn({
        data: [
            { name: 'Campaign A' },
            { name: 'Campaign B' },
            { name: 'Campaign C' },
            { name: 'Campaign D' },
            { name: 'Campaign E' },
            { name: 'Campaign F' },
            { name: 'Campaign G' },
        ],
        skipDuplicates: true
    });

    if (campaigns?.length) {
        const leads = await prisma.lead.createManyAndReturn({
            data: [
                {
                    name: 'Aldi',
                    email: 'aldi@test.com',
                    comment: 'I love this product',
                    campaignId: campaigns?.[0].id
                },
                {
                    name: 'Agung',
                    email: 'agung@test.com',
                    comment: 'I hate this product',
                    campaignId: campaigns?.[1].id
                },
                {
                    name: 'Raincha',
                    email: 'raincha@test.com',
                    comment: 'I am oke with this product',
                    campaignId: campaigns?.[2].id
                },
                {
                    name: 'Sri',
                    email: 'sri@test.com',
                    comment: 'I am oke with this product',
                    campaignId: campaigns?.[3].id
                },
                {
                    name: 'Atep',
                    email: 'atep@test.com',
                    comment: 'I hate this product',
                    campaignId: campaigns?.[4].id
                },
                {
                    name: 'Fajar',
                    email: 'fajar@test.com',
                    comment: 'I love this product',
                    campaignId: campaigns?.[5].id
                },
                {
                    name: 'Zaid',
                    email: 'zaid@test.com',
                    comment: 'I am oke with this product',
                    campaignId: campaigns?.[6].id
                },
            ],
            skipDuplicates: true
        });

        if (leads.length) {
            await prisma.sentiment.create({
                data: {
                    sentiment: 'positive',
                    leadId: leads[0].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'negative',
                    leadId: leads[1].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'neutral',
                    leadId: leads[2].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'neutral',
                    leadId: leads[3].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'negative',
                    leadId: leads[4].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'positive',
                    leadId: leads[5].id
                }
            });

            await prisma.sentiment.create({
                data: {
                    sentiment: 'neutral',
                    leadId: leads[6].id
                }
            });
        }
    }

    console.log('✅ Seed completed');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });