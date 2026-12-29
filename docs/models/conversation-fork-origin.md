# ConversationForkOrigin

Where a forked conversation was copied from. Present only on a fork.


## Example Usage

```typescript
import { ConversationForkOrigin } from "@pipeshub-ai/sdk/models";

let value: ConversationForkOrigin = {
  conversationId: "<value>",
  messageId: "<value>",
  title: "<value>",
};
```

## Fields

| Field                                                                                                                                                                                | Type                                                                                                                                                                                 | Required                                                                                                                                                                             | Description                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `conversationId`                                                                                                                                                                     | *string*                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                   | The conversation this one was forked from                                                                                                                                            |
| `messageId`                                                                                                                                                                          | *string*                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                   | The message of the original the fork was made at                                                                                                                                     |
| `title`                                                                                                                                                                              | *string*                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                   | Title of the original. `null` when the caller cannot open it: it was<br/>deleted or archived, or it belongs to someone else (a fork shared with<br/>another user never names the original).<br/> |
| `atMessageId`                                                                                                                                                                        | *string*                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                   | This conversation's copy of the fork point; the "forked from here" line<br/>goes after it. Absent on forks made before it was recorded.<br/>                                         |