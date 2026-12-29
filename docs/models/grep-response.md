# GrepResponse

Result of `POST /search/grep`.

## Example Usage

```typescript
import { GrepResponse } from "@pipeshub-ai/sdk/models";

let value: GrepResponse = {
  status: "success",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          | Example                                              |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `status`                                             | *string*                                             | :heavy_minus_sign:                                   | N/A                                                  | success                                              |
| `pattern`                                            | *string*                                             | :heavy_minus_sign:                                   | N/A                                                  |                                                      |
| `regex`                                              | *boolean*                                            | :heavy_minus_sign:                                   | N/A                                                  |                                                      |
| `totalRecords`                                       | *number*                                             | :heavy_minus_sign:                                   | N/A                                                  |                                                      |
| `records`                                            | [models.GrepRecord](../models/grep-record.md)[]      | :heavy_minus_sign:                                   | N/A                                                  |                                                      |
| `coverage`                                           | [models.Coverage](../models/coverage.md)             | :heavy_minus_sign:                                   | Whether the search covered everything it could have. |                                                      |