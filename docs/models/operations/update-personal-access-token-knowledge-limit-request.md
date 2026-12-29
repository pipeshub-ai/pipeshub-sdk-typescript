# UpdatePersonalAccessTokenKnowledgeLimitRequest

## Example Usage

```typescript
import { UpdatePersonalAccessTokenKnowledgeLimitRequest } from "@pipeshub-ai/sdk/models/operations";

let value: UpdatePersonalAccessTokenKnowledgeLimitRequest = {
  tokenId: "<id>",
  body: {
    knowledgeLimit: {},
  },
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `tokenId`                                                                                   | *string*                                                                                    | :heavy_check_mark:                                                                          | Personal access token ID                                                                    |
| `body`                                                                                      | [models.UpdatePatKnowledgeLimitRequest](../../models/update-pat-knowledge-limit-request.md) | :heavy_check_mark:                                                                          | The token's new knowledge limit, or null for everything you can see                         |