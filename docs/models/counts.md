# Counts

Present when `include=counts`; otherwise `null`. Counted and carried with `pagination.totalItems`, also through pages that do not ask for them. A later page that asks for counts with a cursor that carries no per-type counts counts the whole result again, `totalItems` too.

## Example Usage

```typescript
import { Counts } from "@pipeshub-ai/sdk/models";

let value: Counts = {
  items: [
    {
      label: "<value>",
      count: 434157,
    },
  ],
  total: 409284,
};
```

## Fields

| Field                                                                                                                   | Type                                                                                                                    | Required                                                                                                                | Description                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `items`                                                                                                                 | [models.Item](../models/item.md)[]                                                                                      | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `total`                                                                                                                 | *number*                                                                                                                | :heavy_check_mark:                                                                                                      | Total number of nodes; may not be exact when `capped` is `true`.                                                        |
| `capped`                                                                                                                | *boolean*                                                                                                               | :heavy_minus_sign:                                                                                                      | `true` when `total` and the counts may not be exact, as for `pagination.totalCapped`. Treat a missing value as `false`. |