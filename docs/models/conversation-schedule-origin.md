# ConversationScheduleOrigin

ADR-SCH-02: the schedule whose firing made this conversation (a classic chat turn run as the schedule's owner). Absent on every other conversation.

## Example Usage

```typescript
import { ConversationScheduleOrigin } from "@pipeshub-ai/sdk/models";

let value: ConversationScheduleOrigin = {
  kind: "schedule",
  scheduleId: "<id>",
  firingId: "<id>",
  scheduleName: "<value>",
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `kind`                                                                                  | [models.ConversationScheduleOriginKind](../models/conversation-schedule-origin-kind.md) | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `scheduleId`                                                                            | *string*                                                                                | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `firingId`                                                                              | *string*                                                                                | :heavy_check_mark:                                                                      | N/A                                                                                     |
| `scheduleName`                                                                          | *string*                                                                                | :heavy_check_mark:                                                                      | The schedule's name when it fired (the conversation is named after it)                  |