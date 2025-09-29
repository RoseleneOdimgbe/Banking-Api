import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class TransferDto {
  @ApiProperty({ example: 'ACC00000001' })
  @IsNotEmpty()
  @IsString()
  sourceAccountNumber: string;

  @ApiProperty({ example: 'ACC00000002' })
  @IsNotEmpty()
  @IsString()
  destinationAccountNumber: string;

  @ApiProperty({ example: 300 })
  @IsNumber()
  @Min(1)
  amount: number;
}