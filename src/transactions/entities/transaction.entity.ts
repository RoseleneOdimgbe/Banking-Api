export enum TransactionType {
    TOPUP = 'topup',
    WITHDRAW = 'withdraw',
    TRANSFER = 'transfer',
  }
  
  export class Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    sourceAccount?: string;
    destinationAccount?: string;
    createdAt: Date;
  }