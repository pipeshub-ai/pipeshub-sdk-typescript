# Version

The version this save published; null for a draft save or a failed publish

## Example Usage

```typescript
import { Version } from "@pipeshub-ai/sdk/models";

let value: Version = {
  agentKey: "<value>",
  version: 478606,
  digest: "<value>",
  source: "rollback",
  publishedBy: null,
  publishedAtTimestamp: 335661,
  rolledBackFrom: 73875,
  note: "<value>",
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `agentKey`                                                                    | *string*                                                                      | :heavy_check_mark:                                                            | N/A                                                                           |
| `version`                                                                     | *number*                                                                      | :heavy_check_mark:                                                            | N/A                                                                           |
| `digest`                                                                      | *string*                                                                      | :heavy_check_mark:                                                            | Digest of the definition it froze                                             |
| `source`                                                                      | [models.AgentUpdateResponseSource](../models/agent-update-response-source.md) | :heavy_check_mark:                                                            | `migration`: version 1 of an agent made before versions (GA-01)               |
| `publishedBy`                                                                 | *string*                                                                      | :heavy_check_mark:                                                            | The user who published it; null for the migration                             |
| `publishedAtTimestamp`                                                        | *number*                                                                      | :heavy_check_mark:                                                            | Epoch milliseconds                                                            |
| `rolledBackFrom`                                                              | *number*                                                                      | :heavy_check_mark:                                                            | The older version a rollback published again                                  |
| `note`                                                                        | *string*                                                                      | :heavy_check_mark:                                                            | N/A                                                                           |