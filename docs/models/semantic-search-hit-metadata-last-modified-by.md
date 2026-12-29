# SemanticSearchHitMetadataLastModifiedBy

Who last changed the record (a LAST_MODIFIED_BY person). Null when none is recorded; absent when it could not be read.

## Example Usage

```typescript
import { SemanticSearchHitMetadataLastModifiedBy } from "@pipeshub-ai/sdk/models";

let value: SemanticSearchHitMetadataLastModifiedBy = {
  id: "<id>",
  name: "<value>",
  isCurrentUser: false,
};
```

## Fields

| Field                                         | Type                                          | Required                                      | Description                                   |
| --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `id`                                          | *string*                                      | :heavy_check_mark:                            | N/A                                           |
| `name`                                        | *string*                                      | :heavy_check_mark:                            | N/A                                           |
| `isCurrentUser`                               | *boolean*                                     | :heavy_check_mark:                            | True only when this is the reader's own user. |