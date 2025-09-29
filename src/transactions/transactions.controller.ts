// import { Controller } from '@nestjs/common';

// @Controller('transactions')
// export class TransactionsController {}

import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { TopUpDto } from './dto/topup.dto';
import { WithdrawDto } from './dto/withdraw.dto';
import { TransferDto } from './dto/transfer.dto';

@ApiTags('Transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post('topup')
  @ApiOperation({ summary: 'Add money to an account' })
  topUp(@Body() topUpDto: TopUpDto) {
    return this.transactionsService.topUp(topUpDto);
  }

  @Post('withdraw')
  @ApiOperation({ summary: 'Withdraw money from an account' })
  withdraw(@Body() withdrawDto: WithdrawDto) {
    return this.transactionsService.withdraw(withdrawDto);
  }

  @Post('transfer')
  @ApiOperation({ summary: 'Transfer money between accounts' })
  transfer(@Body() transferDto: TransferDto) {
    return this.transactionsService.transfer(transferDto);
  }

  @Get('account/:accountNumber')
  @ApiOperation({ summary: 'Get transaction history for an account' })
  getHistory(@Param('accountNumber') accountNumber: string) {
    return this.transactionsService.findByAccount(accountNumber);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search transactions by type or date range' })
  search(
    @Query('type') type?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.transactionsService.search(type, startDate, endDate);
  }
}