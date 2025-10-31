import { CardData } from '@/types';

interface BalanceCardProps {
  data: Pick<CardData, 'limit' | 'balance' | 'available'>;
}

export function BalanceCard({ data }: BalanceCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="text-sm font-medium text-primary-text">Card Balance</h2>
      <div className="mt-1 flex items-baseline gap-0.5">
        <span className="text-4xl font-bold">$</span>
        <span className="text-4xl font-bold">{data.balance.toFixed(2)}</span>
      </div>
      <div className="text-sm text-secondary-text mt-1">
        ${data.available.toFixed(2)} Available
      </div>
    </div>
  );
} 