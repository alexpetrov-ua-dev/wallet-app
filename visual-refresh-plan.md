# Visual Refresh Plan

This document outlines the plan to update the application's visual design to more closely match the provided reference image.

## 1. Color Palette

The current design uses a plain white and gray color scheme. To match the reference, we will introduce a new color palette with more depth and vibrancy.

| Color Name | Hex Code | Usage |
| --- | --- | --- |
| `background` | `#F5F5F7` | Main background color |
| `card-background` | `#FFFFFF` | Background for all cards |
| `primary-text` | `#1D1D1F` | Main text color |
| `secondary-text` | `#86868B` | Subtitles and less important text |
| `accent-green` | `#34C759` | "Payment" transaction amounts |
| `icon-background` | `#000000` | Background for transaction icons |
| `divider` | `#E5E5EA` | Separator lines |

## 2. Typography

The reference image uses the system's default sans-serif font, which is already configured in `tailwind.config.ts`. We will adjust the font sizes and weights to match the design more closely.

- **Card Titles:** `text-sm` (14px), `font-medium`
- **Card Balance:** `text-4xl` (36px), `font-bold`
- **Transaction Names:** `text-base` (16px), `font-semibold`
- **Transaction Descriptions:** `text-sm` (14px), `text-gray-500`

## 3. Component Style Updates

### Dashboard Cards (`BalanceCard`, `NoPaymentDueCard`, `DailyPointsCard`)

- **Layout:** The cards will be arranged in a two-column grid on larger screens and a single column on smaller screens.
- **Styling:** The cards will have a white background, rounded corners (`rounded-xl`), and a subtle shadow (`shadow-sm`).

### Transaction List (`TransactionListItem`)

- **Layout:** The transaction items will be displayed in a list with a divider between each item.
- **Icons:** The transaction icons will be larger and have a black background. We will add a gradient to the "Payment" icon to match the reference.
- **Text:** The text will be restyled to match the new typography guidelines.

## 4. Mermaid Diagram

```mermaid
graph TD
    subgraph "Visual Refresh Plan"
        A["Color Palette"] --> B["Typography"];
        B --> C["Dashboard Cards"];
        C --> D["Transaction List"];
    end
```

This plan provides a clear path to updating the application's appearance. Once you approve this plan, I will switch to 'code' mode to implement these changes.