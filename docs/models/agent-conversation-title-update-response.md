# AgentConversationTitleUpdateResponse

## Example Usage

```typescript
import { AgentConversationTitleUpdateResponse } from "@pipeshub-ai/sdk/models";

let value: AgentConversationTitleUpdateResponse = {
  conversation: {
    messages: [
      {
        appliedFilters: {
          createdAfter: "2025-03-31",
          createdBefore: "2025-03-31",
          modifiedAfter: "2025-03-31",
          modifiedBefore: "2025-03-31",
        },
      },
    ],
  },
  meta: {
    timestamp: new Date("2024-01-27T10:12:39.475Z"),
    duration: 573628,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `conversation`                                                           | [models.StoredAgentConversation](../models/stored-agent-conversation.md) | :heavy_check_mark:                                                       | Stored agent conversation document returned by non-list endpoints.<br/>  |
| `meta`                                                                   | [models.RequestMeta](../models/request-meta.md)                          | :heavy_check_mark:                                                       | Basic request metadata returned by the API.                              |