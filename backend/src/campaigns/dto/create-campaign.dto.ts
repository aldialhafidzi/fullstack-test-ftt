import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateCampaignDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  name: string;
}