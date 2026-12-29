# Check

`{kind: file, path, format?}` (format one of json, csv, pdf, docx, xlsx, pptx, png, jpeg, zip, text),
`{kind: json_schema, path, schema}`, `{kind: citations}`, or `{kind: command, argv, timeoutS?}`.
Paths are relative to the run's workspace and may not contain `.` or `..` segments.


## Example Usage

```typescript
import { Check } from "@pipeshub-ai/sdk/models";

let value: Check = {
  kind: "command",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `kind`                                                        | [models.RunVerifyGateKind](../models/run-verify-gate-kind.md) | :heavy_check_mark:                                            | N/A                                                           |