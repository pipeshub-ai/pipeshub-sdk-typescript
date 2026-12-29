# UpdatePatKnowledgeLimitRequest

Request body for `PATCH /personal-access-tokens/{tokenId}`.
`knowledgeLimit` is required, so a body that leaves it out is refused
rather than read as "everything".


## Example Usage

```typescript
import { UpdatePatKnowledgeLimitRequest } from "@pipeshub-ai/sdk/models";

let value: UpdatePatKnowledgeLimitRequest = {
  knowledgeLimit: {},
};
```

## Fields

| Field                                                                                                                                                                                                          | Type                                                                                                                                                                                                           | Required                                                                                                                                                                                                       | Description                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `knowledgeLimit`                                                                                                                                                                                               | [models.UpdatePatKnowledgeLimitRequestKnowledgeLimit](../models/update-pat-knowledge-limit-request-knowledge-limit.md)                                                                                         | :heavy_check_mark:                                                                                                                                                                                             | What the token may see from now on, the same shape as<br/>`KnowledgeLimit`, or `null` for everything its owner can see<br/>(including sources added later). Sent, it must name at least one<br/>id and at most 50 in all.<br/> |