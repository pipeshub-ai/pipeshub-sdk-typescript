# Retry

Set when a step of the removal failed and is being retried automatically; `null` otherwise.

## Example Usage

```typescript
import { Retry } from "@pipeshub-ai/sdk/models";

let value: Retry = {
  attempts: 467396,
  nextAttemptAt: 286587,
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `attempts`                                           | *number*                                             | :heavy_check_mark:                                   | How many attempts have failed.                       |
| `nextAttemptAt`                                      | *number*                                             | :heavy_check_mark:                                   | When the next attempt is due, in epoch milliseconds. |