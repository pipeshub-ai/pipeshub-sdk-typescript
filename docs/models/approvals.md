# Approvals

## Example Usage

```typescript
import { Approvals } from "@pipeshub-ai/sdk/models";

let value: Approvals = {};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `read`                                                                 | [models.EngineApprovalLevel](../models/engine-approval-level.md)       | :heavy_minus_sign:                                                     | Ranked allow < ask < deny; a narrowing may only make a class stricter. |
| `workspace`                                                            | [models.EngineApprovalLevel](../models/engine-approval-level.md)       | :heavy_minus_sign:                                                     | Ranked allow < ask < deny; a narrowing may only make a class stricter. |
| `write`                                                                | [models.EngineApprovalLevel](../models/engine-approval-level.md)       | :heavy_minus_sign:                                                     | Ranked allow < ask < deny; a narrowing may only make a class stricter. |
| `execute`                                                              | [models.EngineApprovalLevel](../models/engine-approval-level.md)       | :heavy_minus_sign:                                                     | Ranked allow < ask < deny; a narrowing may only make a class stricter. |