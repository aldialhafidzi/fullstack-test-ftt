
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Campaign, Prisma } from '@prisma/client';
import { CreateCampaignDto } from './dto/create-campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(private prisma: PrismaService) { }

  async get({ where }: { where: Prisma.CampaignWhereUniqueInput }): Promise<Campaign | null> {
    return this.prisma.campaign.findUnique({ where });
  }

  async getAll(params: {
    page: number;
    limit: number;
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithRelationInput;
  }): Promise<{ data: Campaign[], total: number }> {
    const { page, limit, where, orderBy } = params;

    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await this.prisma.$transaction([
      this.prisma.campaign.findMany({
        skip,
        take: Number(limit),
        where,
        orderBy,
      }),
      this.prisma.campaign.count(),
    ]);

    return { data, total };
  }

  async create(data: CreateCampaignDto): Promise<Campaign> {
    return this.prisma.campaign.create({ data });
  }

  async update(params: {
    where: Prisma.CampaignWhereUniqueInput;
    data: Prisma.CampaignUpdateInput;
  }): Promise<Campaign> {
    const { where, data } = params;
    return this.prisma.campaign.update({ data, where });
  }

  async delete(where: Prisma.CampaignWhereUniqueInput): Promise<Campaign> {
    return this.prisma.campaign.delete({ where });
  }
}
