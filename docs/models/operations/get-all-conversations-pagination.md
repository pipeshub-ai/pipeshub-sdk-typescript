# GetAllConversationsPagination

## Example Usage

```typescript
import { GetAllConversationsPagination } from "@pipeshub-ai/sdk/models/operations";

let value: GetAllConversationsPagination = {};
```

## Fields

| Field                                                           | Type                                                            | Required                                                        | Description                                                     |
| --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| `page`                                                          | *number*                                                        | :heavy_minus_sign:                                              | N/A                                                             |
| `limit`                                                         | *number*                                                        | :heavy_minus_sign:                                              | N/A                                                             |
| `totalCount`                                                    | *number*                                                        | :heavy_minus_sign:                                              | Matches, counted up to 1,000. `hasNextPage` is exact past that. |
| `totalPages`                                                    | *number*                                                        | :heavy_minus_sign:                                              | N/A                                                             |
| `hasNextPage`                                                   | *boolean*                                                       | :heavy_minus_sign:                                              | N/A                                                             |
| `hasPrevPage`                                                   | *boolean*                                                       | :heavy_minus_sign:                                              | N/A                                                             |