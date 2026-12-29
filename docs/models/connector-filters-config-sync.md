# ConnectorFiltersConfigSync

## Example Usage

```typescript
import { ConnectorFiltersConfigSync } from "@pipeshub-ai/sdk/models";

let value: ConnectorFiltersConfigSync = {
  values: {
    "key": {
      operator: "<value>",
      value: "<value>",
      type: "list",
    },
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `values`                                                                           | Record<string, [models.ConnectorFilterValue](../models/connector-filter-value.md)> | :heavy_check_mark:                                                                 | N/A                                                                                |