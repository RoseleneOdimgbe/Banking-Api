import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class TopUpDto {
  @ApiProperty({ example: 'ACC00000001' })
  @IsNotEmpty()
  @IsString()
  accountNumber: string;

  @ApiProperty({ example: 500 })
  @IsNumber()
  @Min(1)
  amount: number;
}