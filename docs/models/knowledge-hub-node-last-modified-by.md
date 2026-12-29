# KnowledgeHubNodeLastModifiedBy

Who last changed the record. Record rows only; `null` or absent otherwise.

## Example Usage

```typescript
import { KnowledgeHubNodeLastModifiedBy } from "@pipeshub-ai/sdk/models";

let value: KnowledgeHubNodeLastModifiedBy = {
  id: "<id>",
  isCurrentUser: false,
};
```

## Fields

| Field                        | Type                         | Required                     | Description                  |
| ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| `id`                         | *string*                     | :heavy_check_mark:           | User or person node id.      |
| `name`                       | *string*                     | :heavy_minus_sign:           | N/A                          |
| `isCurrentUser`              | *boolean*                    | :heavy_check_mark:           | True when the person is you. |