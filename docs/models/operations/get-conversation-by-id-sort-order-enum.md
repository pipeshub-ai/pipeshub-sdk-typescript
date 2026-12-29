# GetConversationByIdSortOrderEnum

Accepted, and returned in the response's `filters`, but it does not
change the order of the page: `createdAt` keeps the stored order
whichever direction is asked for, and `messageType` and `content`
sort ascending.


## Example Usage

```typescript
import { GetConversationByIdSortOrderEnum } from "@pipeshub-ai/sdk/models/operations";

let value: GetConversationByIdSortOrderEnum = "asc";
```

## Values

```typescript
"asc" | "desc"
```