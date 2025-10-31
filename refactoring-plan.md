# Refactoring and Renaming Plan

This document outlines the plan to refactor the codebase for better organization, maintainability, and consistency.

## 1. New Directory Structure

To improve component organization, we will create the following new directories:

- `src/components/dashboard`: For components related to the main dashboard.
- `src/components/transactions`: For components related to transactions.

## 2. Component Migration and Renaming

The existing components will be moved and renamed as follows:

| Current Path | New Path |
| --- | --- |
| `src/components/CardBalance.tsx` | `src/components/dashboard/BalanceCard.tsx` |
| `src/components/DailyPoints.tsx` | `src/components/dashboard/DailyPointsCard.tsx` |
| `src/components/NoPaymentDue.tsx` | `src/components/dashboard/NoPaymentDueCard.tsx` |
| `src/components/TransactionItem.tsx`| `src/components/transactions/TransactionListItem.tsx` |

## 3. Utility Function Refactoring

The following utility functions will be moved to new, more appropriately named files:

| Function | Current File | New File |
| --- | --- | --- |
| `formatDate` | `src/utils/points.ts` | `src/utils/formatters.ts` |
| `getCashbackPercent` | `src/components/TransactionItem.tsx` | `src/utils/transactions.ts`|
| `calculateDailyPoints` | `src/utils/points.ts` | `src/utils/points.ts` (will remain) |

## 4. Visual Representation

Here is a Mermaid diagram illustrating the proposed changes:

```mermaid
graph TD
    subgraph "Current Structure"
        A["src/components"]
        A --> B["CardBalance.tsx"]
        A --> C["DailyPoints.tsx"]
        A --> D["NoPaymentDue.tsx"]
        A --> E["TransactionItem.tsx"]
        F["src/utils"] --> G["points.ts (formatDate)"]
    end

    subgraph "Proposed Structure"
        H["src/components/dashboard"]
        H --> I["BalanceCard.tsx"]
        H --> J["DailyPointsCard.tsx"]
        H --> K["NoPaymentDueCard.tsx"]
        L["src/components/transactions"] --> M["TransactionListItem.tsx"]
        N["src/utils"] --> O["formatters.ts (formatDate)"]
        N --> P["transactions.ts (getCashbackPercent)"]
    end
```

This plan will make the project more organized and easier to navigate. Please review this plan. If you are satisfied, I will proceed with switching to 'code' mode to implement these changes.
