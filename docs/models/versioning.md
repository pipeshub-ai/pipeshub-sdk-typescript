# Versioning

The agent's published versions (OWD-14); the agent itself is the draft

## Example Usage

```typescript
import { Versioning } from "@pipeshub-ai/sdk/models";

let value: Versioning = {
  latestVersion: 227956,
  latestDigest: "<value>",
  unpublishedChanges: true,
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `latestVersion`                           | *number*                                  | :heavy_check_mark:                        | The version chats run                     |
| `latestDigest`                            | *string*                                  | :heavy_check_mark:                        | N/A                                       |
| `unpublishedChanges`                      | *boolean*                                 | :heavy_check_mark:                        | The draft differs from the latest version |