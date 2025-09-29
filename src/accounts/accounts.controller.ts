// import { Controller } from '@nestjs/common';

// @Controller('accounts')
// export class AccountsController {}

import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
  } from '@nestjs/common';
  import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
  import { AccountsService } from './accounts.service';
  import { CreateAccountDto } from './dto/create-account.dto';
  import { UpdateAccountDto } from './dto/update-account.dto';
  
  @ApiTags('Accounts')
  @Controller('accounts')
  export class AccountsController {
    constructor(private readonly accountsService: AccountsService) {}
  
    @Post()
    @ApiOperation({ summary: 'Create a new account' })
    @ApiResponse({ status: 201, description: 'Account created successfully' })
    create(@Body() createAccountDto: CreateAccountDto) {
      return this.accountsService.create(createAccountDto);
    }
  
    @Get()
    @ApiOperation({ summary: 'Get all accounts' })
    findAll() {
      return this.accountsService.findAll();
    }
  
    @Get('search')
    @ApiOperation({ summary: 'Search accounts by name or email' })
    search(@Query('q') query: string) {
      return this.accountsService.search(query);
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Get account by ID' })
    findOne(@Param('id') id: string) {
      return this.accountsService.findOne(id);
    }
  
    @Patch(':id')
    @ApiOperation({ summary: 'Update account details' })
    update(@Param('id') id: string, @Body() updateAccountDto: UpdateAccountDto) {
      return this.accountsService.update(id, updateAccountDto);
    }
  
    @Delete(':id')
    @ApiOperation({ summary: 'Delete an account' })
    remove(@Param('id') id: string) {
      this.accountsService.remove(id);
      return { message: 'Account deleted successfully' };
    }
  }