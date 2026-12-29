# Symbol

The smallest function, method or class around the line. Present for code records only.

## Example Usage

```typescript
import { Symbol } from "@pipeshub-ai/sdk/models";

let value: Symbol = {};
```

## Fields

| Field                                                             | Type                                                              | Required                                                          | Description                                                       |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| `kind`                                                            | *string*                                                          | :heavy_minus_sign:                                                | `function`, `method`, `class` and so on.                          |
| `name`                                                            | *string*                                                          | :heavy_minus_sign:                                                | Qualified name, for example `method:Cart.compute_order_total_v2`. |
| `signature`                                                       | *string*                                                          | :heavy_minus_sign:                                                | N/A                                                               |
| `startLine`                                                       | *number*                                                          | :heavy_minus_sign:                                                | N/A                                                               |
| `endLine`                                                         | *number*                                                          | :heavy_minus_sign:                                                | N/A                                                               |