# Amount-Based Order Limits

Store administrators can define global default spend limits for sub-accounts. These defaults apply automatically to any sub-account that does not have custom amount limits configured on the storefront.

## Navigation

Go to **Stores > Configuration > Webkul > Customer Sub-account > General Settings**.

## Default Amount Limit Fields

| Field | Description |
| --- | --- |
| **Default Max Order Amount** | Maximum subtotal allowed for a single order (in base currency). Leave empty or `0` for unlimited. |
| **Default Max Order Amount Per Day** | Maximum cumulative daily spend allowed across orders placed today (in base currency). Leave empty or `0` for unlimited. |
| **Default Max Order Amount Per Month** | Maximum cumulative monthly spend allowed across orders placed this month (in base currency). Leave empty or `0` for unlimited. |

## How Limit Resolution Works

1. If a sub-account has a non-empty, positive limit configured on their sub-account profile, that per-sub-account value is enforced.
2. Otherwise, the global **Default Max Order Amount** setting from Admin Configuration is used as a fallback.
3. All amount checks are evaluated in the store's **base currency** against order subtotals during cart submission and checkout (standard and multishipping).
4. If a sub-account exceeds the per-order, daily, or monthly limit, checkout is blocked with a clear error message, or the cart can be routed through the **Cart Approval** workflow when enabled.
