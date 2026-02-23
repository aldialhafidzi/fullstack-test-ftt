
import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { LeadsService } from './leads.service';
import { Lead as LeadModel, Prisma } from '@prisma/client';
import { BaseResponse } from 'src/common/dto/base-response.dto';
import { successResponse } from 'src/common/utils/response.utils';
import { CreateLeadDto } from './dto/create-lead.dto';

@Controller('leads')
export class LeadController {
  constructor(
    private readonly leadService: LeadsService
  ) { }

  @Get('/:id')
  async getDetailLead(@Param('id') id: string): Promise<BaseResponse<LeadModel>> {
    const result = await this.leadService.get({ where: { id } });

    if (!result?.id) throw new BadRequestException({
      message: 'Lead [id] not found',
      field: 'id'
    });

    return successResponse(result, '[GET] Detail Lead Success');
  }

  @Get()
  async getAllLead(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('orderBy') orderBy = 'createdAt',
    @Query('orderType') orderType = 'desc',
    @Query('search') search = undefined,
  ): Promise<BaseResponse<LeadModel[]>> {

    let where: Prisma.LeadWhereInput | undefined

    if (search) {
      where = {
        name: {
          contains: search,
          mode: 'insensitive'
        }
      }
    }

    const result = await this.leadService.getAll({
      page, limit,
      orderBy: {
        [orderBy]: orderType
      },
      where
    });

    return successResponse(
      result.data,
      '[GET] All Lead Success',
      {
        page: Number(page),
        limit: Number(limit),
        total: result.total,
        totalPage: Math.ceil(result.total / Number(limit)),
      },
    );
  }

  @Post()
  async createLead(
    @Body() leadData: CreateLeadDto,
  ): Promise<BaseResponse<LeadModel>> {
    const { name, email, comment, campaignId } = leadData;

    const findData = await this.leadService.get({ where: { email } });

    if (findData?.id) throw new BadRequestException({
      message: 'Email already exist!',
      field: 'email'
    });

    const result = await this.leadService.create({
      name,
      email,
      comment,
      campaign: {
        connect: { id: campaignId }
      }
    })

    return successResponse(result, '[CREATE] Lead Success')
  }

  @Put('/:id')
  async updateLead(
    @Param('id') id: string,
    @Body() leadData: Partial<CreateLeadDto>,
  ): Promise<BaseResponse<LeadModel>> {
    const findData = await this.leadService.get({ where: { id } });

    if (!findData?.id) throw new BadRequestException({
      message: 'Lead [id] not found',
      field: 'id'
    });

    const result = await this.leadService.update({ data: leadData, where: { id } });

    return successResponse(result, '[UPDATE] Lead Success');
  }

  @Delete('/:id')
  async deleteLead(@Param('id') id: string): Promise<BaseResponse<LeadModel>> {
    const findData = await this.leadService.get({ where: { id } });

    if (!findData?.id) throw new BadRequestException({
      message: 'Lead [id] not found',
      field: 'id'
    });

    const result = await this.leadService.delete({ id });

    return successResponse(result, '[DELETE] Lead Success');
  }
}
