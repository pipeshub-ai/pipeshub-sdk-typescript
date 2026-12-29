# AddMessageStreamRequest

## Example Usage

```typescript
import { AddMessageStreamRequest } from "@pipeshub-ai/sdk/models/operations";

let value: AddMessageStreamRequest = {
  conversationId: "<value>",
  body: {
    query: "Can you elaborate on the revenue trends?",
    appliedFilters: {
      createdAfter: "2025-03-31",
      createdBefore: "2025-03-31",
      modifiedAfter: "2025-03-31",
      modifiedBefore: "2025-03-31",
    },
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
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                                         | Type                                                                                                                                                                                                                                                                          | Required                                                                                                                                                                                                                                                                      | Description                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `idempotencyKey`                                                                                                                                                                                                                                                              | *string*                                                                                                                                                                                                                                                                      | :heavy_minus_sign:                                                                                                                                                                                                                                                            | Names this turn so a client can send it again without a second run:<br/>a turn the durable agent harness admitted under the same key streams<br/>that run again. Without it, the body's `runId` names the turn.<br/>1-128 characters of `A-Z a-z 0-9 . _ : -`; anything else is a `400`.<br/> |
| `conversationId`                                                                                                                                                                                                                                                              | *string*                                                                                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                                                                                            | Identifier of the conversation to append the message to. The<br/>conversation must belong to the caller and must not be deleted.<br/>                                                                                                                                         |
| `body`                                                                                                                                                                                                                                                                        | [models.ConversationMessageStreamRequest](../../models/conversation-message-stream-request.md)                                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                                            | Request payload                                                                                                                                                                                                                                                               |