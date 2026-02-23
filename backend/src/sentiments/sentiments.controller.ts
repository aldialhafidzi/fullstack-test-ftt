import { BadRequestException, Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { SentimentsService } from './sentiments.service';
import { BaseResponse } from 'src/common/dto/base-response.dto';
import { Sentiment as SentimentModel, Prisma } from '@prisma/client';
import { successResponse } from 'src/common/utils/response.utils';

@Controller('sentiments')
export class SentimentsController {
    constructor(
        private readonly sentimentService: SentimentsService
    ) { }

    @Get('/:id')
    async getDetailSentiment(@Param('id') id: string): Promise<BaseResponse<SentimentModel>> {
        const result = await this.sentimentService.get({ where: { id } });

        if (!result?.id) throw new BadRequestException({
            message: 'Sentiment [id] not found',
            field: 'id'
        });

        return successResponse(result, '[GET] Detail Sentiment Success');
    }

    @Get()
    async getAllSentiment(
        @Query('page') page = 1,
        @Query('limit') limit = 10,
        @Query('orderBy') orderBy = 'createdAt',
        @Query('orderType') orderType = 'desc',
        @Query('search') search = undefined,
    ): Promise<BaseResponse<SentimentModel[]>> {

        let where: Prisma.SentimentWhereInput | undefined

        if (search) {
            where = {
                sentiment: {
                    contains: search,
                    mode: 'insensitive'
                }
            }
        }

        const result = await this.sentimentService.getAll({
            page, limit,
            orderBy: {
                [orderBy]: orderType
            },
            where
        });

        return successResponse(
            result.data,
            '[GET] All Sentiment Success',
            {
                page: Number(page),
                limit: Number(limit),
                total: result.total,
                totalPage: Math.ceil(result.total / Number(limit)),
            },
        );
    }

    @Delete('/:id')
    async deleteSentiment(@Param('id') id: string): Promise<BaseResponse<SentimentModel>> {
        const findData = await this.sentimentService.get({ where: { id } });

        if (!findData?.id) throw new BadRequestException({
            message: 'Sentiment [id] not found',
            field: 'id'
        });

        const result = await this.sentimentService.delete({ id });

        return successResponse(result, '[DELETE] Sentiment Success');
    }
}
