# UpdatePatKnowledgeLimitResponse

Response body for `PATCH /personal-access-tokens/{tokenId}` (`updateKnowledgeLimit`).

## Example Usage

```typescript
import { UpdatePatKnowledgeLimitResponse } from "@pipeshub-ai/sdk/models";

let value: UpdatePatKnowledgeLimitResponse = {
  token: {
    id: "<id>",
    name: "<value>",
    scopes: [],
    createdAt: new Date("2025-11-29T08:26:10.979Z"),
    expiresAt: new Date("2024-08-08T01:48:04.737Z"),
  },
};
```

## Fields

| Field                                                                                                                                                                                                                | Type                                                                                                                                                                                                                 | Required                                                                                                                                                                                                             | Description                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `token`                                                                                                                                                                                                              | [models.PatListItem](../models/pat-list-item.md)                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                                                                   | A personal access token as seen by its own creator (one element of<br/>`GET /personal-access-tokens`'s `tokens` array, or the `token` object<br/>returned by `POST /personal-access-tokens` before `accessToken` is added).<br/> |