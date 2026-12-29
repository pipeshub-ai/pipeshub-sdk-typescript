# MailRecord

## Example Usage

```typescript
import { MailRecord } from "@pipeshub-ai/sdk/models";

let value: MailRecord = {};
```

## Fields

| Field                                               | Type                                                | Required                                            | Description                                         |
| --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `id`                                                | *string*                                            | :heavy_minus_sign:                                  | The record's id. Absent on some graph databases.    |
| `threadId`                                          | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `isParent`                                          | *boolean*                                           | :heavy_minus_sign:                                  | N/A                                                 |
| `internalDate`                                      | *string*                                            | :heavy_minus_sign:                                  | The mailbox's own time for the mail.                |
| `subject`                                           | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `date`                                              | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `from`                                              | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `to`                                                | *string*[]                                          | :heavy_minus_sign:                                  | N/A                                                 |
| `cc`                                                | *string*[]                                          | :heavy_minus_sign:                                  | N/A                                                 |
| `bcc`                                               | *string*[]                                          | :heavy_minus_sign:                                  | As in the mailbox copy this record was synced from. |
| `messageIdHeader`                                   | *string*                                            | :heavy_minus_sign:                                  | The mail's `Message-ID` header.                     |
| `historyId`                                         | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `webUrl`                                            | *string*                                            | :heavy_minus_sign:                                  | N/A                                                 |
| `labelIds`                                          | *string*[]                                          | :heavy_minus_sign:                                  | N/A                                                 |
| `conversationIndex`                                 | *string*                                            | :heavy_minus_sign:                                  | The thread position Outlook gives a mail.           |