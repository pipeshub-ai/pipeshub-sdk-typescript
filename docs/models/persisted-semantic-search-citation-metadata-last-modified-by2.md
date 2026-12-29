# PersistedSemanticSearchCitationMetadataLastModifiedBy2

Who last changed the record (a LAST_MODIFIED_BY person). Null when none is recorded; absent when it could not be read.

## Example Usage

```typescript
import { PersistedSemanticSearchCitationMetadataLastModifiedBy2 } from "@pipeshub-ai/sdk/models";

let value: PersistedSemanticSearchCitationMetadataLastModifiedBy2 = {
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