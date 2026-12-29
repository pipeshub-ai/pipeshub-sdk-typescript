# AgentConversationDeleteResponse

Envelope returned by `DELETE /agents/{agentKey}/conversations/{conversationId}`.
A conversation that does not exist, belongs to a different agent, or was
already deleted is a `404`.
`conversation` is null when another request deleted it while this one was running.


## Example Usage

```typescript
import { AgentConversationDeleteResponse } from "@pipeshub-ai/sdk/models";

let value: AgentConversationDeleteResponse = {
  message: "Conversation deleted successfully",
  conversation: {
    messages: [
      {
        contentFormat: "MARKDOWN",
        appliedFilters: {
          createdAfter: "2025-03-31",
          createdBefore: "2025-03-31",
          modifiedAfter: "2025-03-31",
          modifiedBefore: "2025-03-31",
        },
      },
    ],
  },
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `message`                                       | [models.MessageEnum](../models/message-enum.md) | :heavy_check_mark:                              | N/A                                             |
| `conversation`                                  | *models.ConversationUnion*                      | :heavy_check_mark:                              | N/A                                             |