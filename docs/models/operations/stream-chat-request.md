# StreamChatRequest

## Example Usage

```typescript
import { StreamChatRequest } from "@pipeshub-ai/sdk/models/operations";

let value: StreamChatRequest = {
  body: {
    query: "What are the key findings from our Q4 financial report?",
    appliedFilters: {
      createdAfter: "2025-03-31",
      createdBefore: "2025-03-31",
      modifiedAfter: "2025-03-31",
      modifiedBefore: "2025-03-31",
    },
    modelKey: "gpt-5.6-luna",
    modelName: "gpt-5.6-luna",
    modelFriendlyName: "gpt-5.6-Luna",
    timezone: "America/New_York",
    currentTime: new Date("2026-04-12T16:00:00+05:30"),
    tools: [
      "jira.create_issue",
      "confluence.search_content",
    ],
    createdAfter: "2025-03-31",
    createdBefore: "2025-03-31",
    modifiedAfter: "2025-03-31",
    modifiedBefore: "2025-03-31",
    repository: {
      url: "https://github.com/acme/widgets",
      toolsetInstanceId: "<id>",
    },
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                                         | Type                                                                                                                                                                                                                                                                          | Required                                                                                                                                                                                                                                                                      | Description                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `idempotencyKey`                                                                                                                                                                                                                                                              | *string*                                                                                                                                                                                                                                                                      | :heavy_minus_sign:                                                                                                                                                                                                                                                            | Names this turn so a client can send it again without a second run:<br/>a turn the durable agent harness admitted under the same key streams<br/>that run again. Without it, the body's `runId` names the turn.<br/>1-128 characters of `A-Z a-z 0-9 . _ : -`; anything else is a `400`.<br/> |
| `body`                                                                                                                                                                                                                                                                        | [models.ConversationStreamRequest](../../models/conversation-stream-request.md)                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                                                                            | Request payload                                                                                                                                                                                                                                                               |