import { randomUUID } from 'crypto';

class Transaction {
  id: string;

  title: string;

  value: number;

  type: 'income' | 'outcome';

  constructor({ title, value, type }: Omit<Transaction, 'id'>) {
    this.id = randomUUID();
    this.title = title;
    this.value = value;
    this.type = type;
  }
}

export default Transaction;
