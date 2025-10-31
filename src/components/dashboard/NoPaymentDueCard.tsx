export function NoPaymentDueCard() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm h-full relative">
      <div>
        <h2 className="text-sm font-bold text-primary-text">No Payment Due</h2>
        <p className="text-sm text-secondary-text">You&apos;ve paid your September balance.</p>
      </div>
      <div className="absolute bottom-4 right-4 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
        <span className="text-primary-text text-3xl font-bold">✓</span>
      </div>
    </div>
  );
} 