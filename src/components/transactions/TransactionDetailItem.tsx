import React from 'react';

export const DetailItem = ({ 
  label, 
  value, 
  subtitle,
  isLast = false,
  inline = false
}: { 
  label: string, 
  value: React.ReactNode,
  subtitle?: string,
  isLast?: boolean,
  inline?: boolean
}) => (
  <>
    <div className="py-2 px-4">
      <div className="flex items-baseline">
        <div className="font-semibold text-black">{label}</div>
        {inline ? (
          <>
            <div className="ml-1 font-semibold">{value}</div>
            <div className="ml-auto"></div>
          </>
        ) : (
          !subtitle && <div className="ml-auto text-right">{value}</div>
        )}
      </div>
      {subtitle && (
        <div>
          {!inline && <div className="mt-1">{value}</div>}
          <div className="text-gray-500 text-sm">{subtitle}</div>
        </div>
      )}
    </div>
    {!isLast && <div className="h-[1px] bg-gray-200 mx-4" />}
  </>
);