# RunVerifyGate

G-05 deterministic checks run when the run says it is done.

## Example Usage

```typescript
import { RunVerifyGate } from "@pipeshub-ai/sdk/models";

let value: RunVerifyGate = {
  checks: [],
  onFail: "flag",
};
```

## Fields

| Field                                 | Type                                  | Required                              | Description                           |
| ------------------------------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- |
| `checks`                              | [models.Check](../models/check.md)[]  | :heavy_check_mark:                    | N/A                                   |
| `onFail`                              | [models.OnFail](../models/on-fail.md) | :heavy_check_mark:                    | N/A                                   |
| `maxRounds`                           | *number*                              | :heavy_minus_sign:                    | N/A                                   |