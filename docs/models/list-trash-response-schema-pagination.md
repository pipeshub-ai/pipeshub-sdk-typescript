# ListTrashResponseSchemaPagination

## Example Usage

```typescript
import { ListTrashResponseSchemaPagination } from "@pipeshub-ai/sdk/models";

let value: ListTrashResponseSchemaPagination = {
  page: 906649,
  limit: 226599,
  totalCount: 159617,
  totalPages: 940774,
  totalCapped: false,
  nextCursor: "<value>",
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `page`                                                                                      | *number*                                                                                    | :heavy_check_mark:                                                                          | The page asked for; with a cursor, only the client's own count, sent back                   |
| `limit`                                                                                     | *number*                                                                                    | :heavy_check_mark:                                                                          | N/A                                                                                         |
| `totalCount`                                                                                | *number*                                                                                    | :heavy_check_mark:                                                                          | Items in the list, exact up to 10,000; 10,000 when `totalCapped`                            |
| `totalPages`                                                                                | *number*                                                                                    | :heavy_check_mark:                                                                          | Pages of `limit` items in `totalCount`                                                      |
| `totalCapped`                                                                               | *boolean*                                                                                   | :heavy_check_mark:                                                                          | More than 10,000 items; `totalCount` is then a lower bound. Page further with `nextCursor`. |
| `nextCursor`                                                                                | *string*                                                                                    | :heavy_check_mark:                                                                          | Pass as `cursor` to get the page after this one; null on the last page                      |