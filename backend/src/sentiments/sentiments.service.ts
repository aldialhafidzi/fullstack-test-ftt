import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service';
import { Sentiment, Prisma } from '@prisma/client';

@Injectable()
export class SentimentsService {
  constructor(
    private prisma: PrismaService,
    private readonly httpService: HttpService,
  ) { }

  async analyze(text?: unknown): Promise<string> {
    const url = process.env.MACHINE_LEARNING_API_URL || 'http://localhost:8000';

    try {
      const response = await firstValueFrom(
        this.httpService.post(`${url}/analyze`, { text }),
      );

      return response.data.sentiment;
    } catch (error) {
      throw new HttpException(
        'AI service unavailable',
        503,
      );
    }
  }

  async get({ where }: { where: Prisma.SentimentWhereUniqueInput }): Promise<Sentiment | null> {
    return this.prisma.sentiment.findUnique({ where });
  }

  async getAll(params: {
    page: number;
    limit: number;
    where?: Prisma.SentimentWhereInput;
    orderBy?: Prisma.SentimentOrderByWithRelationInput;
  }): Promise<{ data: Sentiment[], total: number }> {
    const { page, limit, where, orderBy } = params;

    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await this.prisma.$transaction([
      this.prisma.sentiment.findMany({
        skip,
        take: Number(limit),
        where,
        orderBy,
        include: {
          lead: true
        }
      }),
      this.prisma.sentiment.count(),
    ]);

    return { data, total };
  }

  async create(data: Prisma.SentimentCreateInput): Promise<Sentiment> {
    const result = await this.prisma.sentiment.create({ data });
    return result;
  }

  async update(params: {
    where: Prisma.SentimentWhereUniqueInput;
    data: Prisma.SentimentUpdateInput;
  }): Promise<Sentiment> {
    const { where, data } = params;
    return this.prisma.sentiment.update({ data, where });
  }

  async delete(where: Prisma.SentimentWhereUniqueInput): Promise<Sentiment> {
    return this.prisma.sentiment.delete({ where });
  }
}