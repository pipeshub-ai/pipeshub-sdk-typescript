# Purge

The purge's progress on a deleted user.

## Example Usage

```typescript
import { Purge } from "@pipeshub-ai/sdk/models";

let value: Purge = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `requestedAt`                                                                  | *number*                                                                       | :heavy_minus_sign:                                                             | When the purge was asked for (epoch ms).                                       |
| `attempts`                                                                     | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `lastError`                                                                    | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `heirUserId`                                                                   | *string*                                                                       | :heavy_minus_sign:                                                             | The admin who took over what the deleted user owned; absent when nobody could. |