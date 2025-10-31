'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faCreditCard } from '@fortawesome/free-solid-svg-icons';
import { Transaction } from '@/types';
import { formatDate } from '@/utils/formatters';
import { getCashbackPercent } from '@/utils/transactions';
import Link from 'next/link';
import { AppleLogo } from '../icons/AppleLogo';
import { IkeaLogo } from '../icons/IkeaLogo';
import { TargetLogo } from '../icons/TargetLogo';

interface TransactionListItemProps {
  transaction: Transaction;
}

export function TransactionListItem({ transaction }: TransactionListItemProps) {
  const formattedDate = formatDate(transaction.date);
  const cashback = getCashbackPercent(transaction);

  const renderIcon = () => {
    switch (transaction.icon) {
      case 'apple':
        return <AppleLogo className="w-7 h-7 fill-current text-white" />;
      case 'ikea':
        return <IkeaLogo className="w-7 h-7 fill-current text-white" />;
      case 'target':
        return <TargetLogo className="w-7 h-7 fill-current text-white" />;
      case 'payment':
        return <FontAwesomeIcon icon={faCreditCard} className="text-white text-2xl" />;
      default:
        return <FontAwesomeIcon icon={faCreditCard} className="text-white text-2xl" />;
    }
  };

  return (
    <Link href={`/transaction/${transaction.id}`}>
      <div className="flex items-center p-4 hover:bg-gray-50 cursor-pointer">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${transaction.type === 'Payment' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-black'}`}>
          {renderIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-4">
            <div className="min-w-0">
              <h3 className="font-semibold truncate text-base text-primary-text">{transaction.name}</h3>
              <p className="text-sm text-secondary-text truncate">
                {transaction.isPending && 'Pending - '}
                {transaction.description}
              </p>
              <p className="text-xs text-secondary-text truncate">
                {transaction.authorizedUser && `${transaction.authorizedUser} - `}
                {formattedDate}
              </p>
            </div>
            <div className="flex items-center shrink-0">
              <div className="flex flex-col items-end mr-2">
                <div className={`font-semibold ${transaction.type === 'Payment' ? 'text-accent-green' : 'text-primary-text'}`}>
                  {transaction.type === 'Payment' ? '+' : ''}
                  ${transaction.amount.toFixed(2)}
                </div>
                {cashback && (
                  <div className="text-xs text-secondary-text mt-0.5 font-medium px-1 bg-gray-100 rounded">
                    {cashback}
                  </div>
                )}
              </div>
              <FontAwesomeIcon icon={faChevronRight} className="text-gray-400 text-sm" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}