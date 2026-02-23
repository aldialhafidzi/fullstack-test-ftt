
import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Lead, Prisma } from '@prisma/client';
import { Queue } from 'bullmq';
import { SentimentsService } from 'src/sentiments/sentiments.service';

@Injectable()
export class LeadsService {
  constructor(
    private prisma: PrismaService,
    private sentiment: SentimentsService,
    @Inject('LEAD_QUEUE') private queue: Queue,
  ) { }

  async get({ where }: { where: Prisma.LeadWhereUniqueInput }): Promise<Lead | null> {
    return this.prisma.lead.findUnique({
      where,
      include: {
        campaign: true,
        sentiment: true
      }
    });
  }

  async getAll(params: {
    page: number;
    limit: number;
    where?: Prisma.LeadWhereInput;
    orderBy?: Prisma.LeadOrderByWithRelationInput;
  }): Promise<{ data: Lead[], total: number }> {
    const { page, limit, where, orderBy } = params;

    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await this.prisma.$transaction([
      this.prisma.lead.findMany({
        skip,
        take: Number(limit),
        where,
        orderBy,
        include: {
          campaign: true,
          sentiment: true
        }
      }),
      this.prisma.lead.count(),
    ]);

    return { data, total };
  }

  async create(data: Prisma.LeadCreateInput): Promise<Lead> {
    const sentiment = await this.sentiment.analyze(
      data.comment
    );

    const result = await this.prisma.lead.create({ data });
    await this.prisma.sentiment.create({ data: { leadId: result.id, sentiment } })

    await this.queue.add(
      'lead-created',
      {
        email: result.email,
      },
      {
        attempts: 3,
        backoff: {
          type: 'fixed',
          delay: 3000,
        },
        removeOnComplete: true,
        removeOnFail: false,
      },
    );

    return result;
  }

  async update(params: {
    where: Prisma.LeadWhereUniqueInput;
    data: Prisma.LeadUpdateInput;
  }): Promise<Lead> {
    const { where, data } = params;
    return this.prisma.lead.update({ data, where });
  }

  async delete(where: Prisma.LeadWhereUniqueInput): Promise<Lead> {
    return this.prisma.lead.delete({ where });
  }
}
