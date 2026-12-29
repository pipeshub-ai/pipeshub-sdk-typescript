# ConversationFork

A fork the caller made of this conversation.

## Example Usage

```typescript
import { ConversationFork } from "@pipeshub-ai/sdk/models";

let value: ConversationFork = {
  conversationId: "<value>",
  title: "<value>",
  fromMessageId: "<value>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `conversationId`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | The fork                                                                       |
| `title`                                                                        | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `fromMessageId`                                                                | *string*                                                                       | :heavy_check_mark:                                                             | The message of this conversation the fork was made at; the link goes after it. |