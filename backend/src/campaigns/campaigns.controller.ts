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
import { CampaignsService } from './campaigns.service';
import { Campaign as CampaignModel, Prisma } from '@prisma/client';
import { successResponse } from 'src/common/utils/response.utils';
import { BaseResponse } from 'src/common/dto/base-response.dto';
import { CreateCampaignDto } from './dto/create-campaign.dto';

@Controller('campaigns')
export class CampaignsController {
    constructor(
        private readonly campaignService: CampaignsService
    ) { }

    @Get(':id')
    async getDetailCampaign(@Param('id') id: string): Promise<BaseResponse<CampaignModel>> {
        const result = await this.campaignService.get({ where: { id } });

        if (!result?.id) throw new BadRequestException({
            message: 'Campaign [id] not found',
            field: 'id'
        });

        return successResponse(result, '[GET] Detail Campaign Success');
    }

    @Get()
    async getAllCampaign(
        @Query('page') page = 1,
        @Query('limit') limit = 10,
        @Query('orderBy') orderBy = 'createdAt',
        @Query('orderType') orderType = 'desc',
        @Query('search') search = undefined,
    ): Promise<BaseResponse<CampaignModel[]>> {

        let where: Prisma.CampaignWhereInput | undefined

        if (search) {
            where = {
                name: {
                    contains: search,
                    mode: 'insensitive'
                }
            }
        }

        const result = await this.campaignService.getAll({
            page, limit,
            orderBy: {
                [orderBy]: orderType
            },
            where
        });

        return successResponse(
            result.data,
            '[GET] All Campaign Success',
            {
                page: Number(page),
                limit: Number(limit),
                total: result.total,
                totalPage: Math.ceil(result.total / Number(limit)),
            },
        );
    }

    @Post()
    async createCampaign(
        @Body() { name }: CreateCampaignDto,
    ): Promise<BaseResponse<CampaignModel>> {
        const result = await this.campaignService.create({ name });

        return successResponse(result, '[CREATE] Campaign Success');
    }

    @Put(':id')
    async updateCampaign(
        @Param('id') id: string,
        @Body() data: Partial<CreateCampaignDto>,
    ): Promise<BaseResponse<CampaignModel>> {
        const findData = await this.campaignService.get({ where: { id } });

        if (!findData?.id) throw new BadRequestException({
            message: 'Campaign [id] not found',
            field: 'id'
        });

        const result = await this.campaignService.update({ data, where: { id } });

        return successResponse(result, '[UPDATE] Campaign Success');
    }

    @Delete('/:id')
    async deleteCampaign(@Param('id') id: string): Promise<BaseResponse<CampaignModel>> {
        const findData = await this.campaignService.get({ where: { id } });

        if (!findData?.id) throw new BadRequestException({
            message: 'Campaign [id] not found',
            field: 'id'
        });


        const result = await this.campaignService.delete({ id });

        return successResponse(result, '[DELETE] Campaign Success');
    }
}
