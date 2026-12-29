# GetUploadReadinessRequest

## Example Usage

```typescript
import { GetUploadReadinessRequest } from "@pipeshub-ai/sdk/models/operations";

let value: GetUploadReadinessRequest = {};
```

## Fields

| Field                                                                       | Type                                                                        | Required                                                                    | Description                                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `kind`                                                                      | [operations.Kind](../../models/operations/kind.md)                          | :heavy_minus_sign:                                                          | N/A                                                                         |
| `name`                                                                      | *string*[]                                                                  | :heavy_minus_sign:                                                          | A file name already chosen. Repeat it for each file; at most 1000 are read. |