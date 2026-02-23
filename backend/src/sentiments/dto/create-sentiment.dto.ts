import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateSentimentnDto {
  @IsNotEmpty()
  @IsString()
  sentiment: string;

  @IsNotEmpty()
  @IsUUID()
  leadId: string;
}