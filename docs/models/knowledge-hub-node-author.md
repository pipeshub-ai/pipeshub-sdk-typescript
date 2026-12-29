# KnowledgeHubNodeAuthor

Who wrote the record. Record rows only; `null` or absent for apps, groups and folders, and when no author is known.

## Example Usage

```typescript
import { KnowledgeHubNodeAuthor } from "@pipeshub-ai/sdk/models";

let value: KnowledgeHubNodeAuthor = {
  id: "<id>",
  isCurrentUser: true,
};
```

## Fields

| Field                        | Type                         | Required                     | Description                  |
| ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| `id`                         | *string*                     | :heavy_check_mark:           | User or person node id.      |
| `name`                       | *string*                     | :heavy_minus_sign:           | N/A                          |
| `isCurrentUser`              | *boolean*                    | :heavy_check_mark:           | True when the person is you. |