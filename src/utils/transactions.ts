import { Transaction } from '@/types';

export const getCashbackPercent = (transaction: Transaction): string => {
  if (transaction.type === 'Payment') return '';
  
  if (transaction.name === 'Apple') {
    return '3%';
  }
  
  return '2%';
};