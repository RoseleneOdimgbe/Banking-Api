// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class TransactionsService {}

import { Injectable, BadRequestException } from '@nestjs/common';
import { AccountsService } from '../accounts/accounts.service';
import { TopUpDto } from './dto/topup.dto';
import { WithdrawDto } from './dto/withdraw.dto';
import { TransferDto } from './dto/transfer.dto';
import { Transaction, TransactionType } from './entities/transaction.entity';

@Injectable()
export class TransactionsService {
  private transactions: Transaction[] = [];

  constructor(private readonly accountsService: AccountsService) {}

  topUp(topUpDto: TopUpDto): Transaction {
    const account = this.accountsService.findByAccountNumber(topUpDto.accountNumber);
    
    // Add money to account
    account.balance += topUpDto.amount;

    // Record transaction
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: TransactionType.TOPUP,
      amount: topUpDto.amount,
      destinationAccount: topUpDto.accountNumber,
      createdAt: new Date(),
    };

    this.transactions.push(transaction);
    return transaction;
  }

  withdraw(withdrawDto: WithdrawDto): Transaction {
    const account = this.accountsService.findByAccountNumber(withdrawDto.accountNumber);

    // Check if enough balance
    if (account.balance < withdrawDto.amount) {
      throw new BadRequestException('Insufficient balance');
    }

    // Deduct money
    account.balance -= withdrawDto.amount;

    // Record transaction
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: TransactionType.WITHDRAW,
      amount: withdrawDto.amount,
      sourceAccount: withdrawDto.accountNumber,
      createdAt: new Date(),
    };

    this.transactions.push(transaction);
    return transaction;
  }

  transfer(transferDto: TransferDto): Transaction {
    const sourceAccount = this.accountsService.findByAccountNumber(
      transferDto.sourceAccountNumber,
    );
    const destAccount = this.accountsService.findByAccountNumber(
      transferDto.destinationAccountNumber,
    );

    // Check if enough balance
    if (sourceAccount.balance < transferDto.amount) {
      throw new BadRequestException('Insufficient balance');
    }

    // Perform transfer
    sourceAccount.balance -= transferDto.amount;
    destAccount.balance += transferDto.amount;

    // Record transaction
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: TransactionType.TRANSFER,
      amount: transferDto.amount,
      sourceAccount: transferDto.sourceAccountNumber,
      destinationAccount: transferDto.destinationAccountNumber,
      createdAt: new Date(),
    };

    this.transactions.push(transaction);
    return transaction;
  }

  findByAccount(accountNumber: string): Transaction[] {
    return this.transactions.filter(
      txn =>
        txn.sourceAccount === accountNumber ||
        txn.destinationAccount === accountNumber,
    );
  }

  search(type?: string, startDate?: string, endDate?: string): Transaction[] {
    let result = this.transactions;

    if (type) {
      result = result.filter(txn => txn.type === type);
    }

    if (startDate) {
      const start = new Date(startDate);
      result = result.filter(txn => txn.createdAt >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      result = result.filter(txn => txn.createdAt <= end);
    }

    return result;
  }
}