# Person

## Example Usage

```typescript
import { Person } from "@pipeshub-ai/sdk/models";

let value: Person = {
  roles: [],
  ids: [
    "<value 1>",
    "<value 2>",
  ],
  labels: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `roles`                                                          | [models.AppliedFiltersRole](../models/applied-filters-role.md)[] | :heavy_check_mark:                                               | N/A                                                              |
| `ids`                                                            | *string*[]                                                       | :heavy_check_mark:                                               | N/A                                                              |
| `labels`                                                         | *string*[]                                                       | :heavy_check_mark:                                               | N/A                                                              |