import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { NoPaymentDueCard } from '@/components/dashboard/NoPaymentDueCard';
import { DailyPointsCard } from '@/components/dashboard/DailyPointsCard';
import { TransactionListItem } from '@/components/transactions/TransactionListItem';
import walletData from '@/data/wallet-data.json';
import { CardData } from '@/types';

export default function TransactionsList() {
  const { cardData } = walletData as { cardData: CardData };

  // Sort transactions by date in descending order (newest first)
  const sortedTransactions = [...cardData.transactions].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="p-5 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3">
          <BalanceCard data={cardData} />
          <DailyPointsCard dailyPoints={cardData.dailyPoints} />
        </div>
        <NoPaymentDueCard />
      </div>
      
      <h2 className="text-[17px] font-bold text-gray-900 px-0.5">Latest Transactions</h2>
      <div className="bg-white rounded-xl shadow-sm !mt-0">
        {sortedTransactions.map((transaction, index) => (
          <div key={transaction.id}>
            <TransactionListItem
              transaction={transaction}
            />
            {index < sortedTransactions.length - 1 && (
              <div className="h-[1px] bg-gray-200 mx-4" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
} 