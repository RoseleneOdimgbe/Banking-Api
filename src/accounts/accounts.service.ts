// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class AccountsService {}

import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { Account } from './entities/account.entity';

@Injectable()
export class AccountsService {
  // In-memory database (simple array for beginners)
  private accounts: Account[] = [];
  private accountCounter = 1;

  // Generate unique account number
  private generateAccountNumber(): string {
    return `ACC${String(this.accountCounter++).padStart(8, '0')}`;
  }

  create(createAccountDto: CreateAccountDto): Account {
    // Check if email already exists
    const existingAccount = this.accounts.find(
      acc => acc.email === createAccountDto.email
    );
    if (existingAccount) {
      throw new ConflictException('Email already exists');
    }

    const account: Account = {
      id: Date.now().toString(),
      accountNumber: this.generateAccountNumber(),
      name: createAccountDto.name,
      email: createAccountDto.email,
      balance: createAccountDto.balance,
      createdAt: new Date(),
    };

    this.accounts.push(account);
    return account;
  }

  findAll(): Account[] {
    return this.accounts;
  }

  findOne(id: string): Account {
    const account = this.accounts.find(acc => acc.id === id);
    if (!account) {
      throw new NotFoundException(`Account with ID ${id} not found`);
    }
    return account;
  }

  findByAccountNumber(accountNumber: string): Account {
    const account = this.accounts.find(acc => acc.accountNumber === accountNumber);
    if (!account) {
      throw new NotFoundException(`Account ${accountNumber} not found`);
    }
    return account;
  }

  update(id: string, updateAccountDto: UpdateAccountDto): Account {
    const account = this.findOne(id);
    
    // Check if new email already exists (for another account)
    if (updateAccountDto.email) {
      const emailExists = this.accounts.find(
        acc => acc.email === updateAccountDto.email && acc.id !== id
      );
      if (emailExists) {
        throw new ConflictException('Email already exists');
      }
    }

    Object.assign(account, updateAccountDto);
    return account;
  }

  remove(id: string): void {
    const index = this.accounts.findIndex(acc => acc.id === id);
    if (index === -1) {
      throw new NotFoundException(`Account with ID ${id} not found`);
    }
    this.accounts.splice(index, 1);
  }

  search(query: string): Account[] {
    const lowerQuery = query.toLowerCase();
    return this.accounts.filter(
      acc =>
        acc.name.toLowerCase().includes(lowerQuery) ||
        acc.email.toLowerCase().includes(lowerQuery)
    );
  }
}