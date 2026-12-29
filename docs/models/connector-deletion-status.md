# ConnectorDeletionStatus

## Example Usage

```typescript
import { ConnectorDeletionStatus } from "@pipeshub-ai/sdk/models";

let value: ConnectorDeletionStatus = {
  connectorId: "<id>",
  status: "<value>",
  startedAt: 281128,
  recordsLeft: null,
  retry: {
    attempts: 924049,
    nextAttemptAt: 671246,
  },
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `connectorId`                                                                                                                          | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `status`                                                                                                                               | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | The connector's status. `DELETING` while it is being removed; any other value means the removal failed and the connector was put back. |
| `startedAt`                                                                                                                            | *number*                                                                                                                               | :heavy_check_mark:                                                                                                                     | When the removal started, in epoch milliseconds. `null` unless `status` is `DELETING`.                                                 |
| `recordsLeft`                                                                                                                          | *number*                                                                                                                               | :heavy_check_mark:                                                                                                                     | How many of the connector's records are still there. `null` unless `status` is `DELETING`.                                             |
| `retry`                                                                                                                                | [models.Retry](../models/retry.md)                                                                                                     | :heavy_check_mark:                                                                                                                     | Set when a step of the removal failed and is being retried automatically; `null` otherwise.                                            |