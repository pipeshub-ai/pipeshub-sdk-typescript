# PersistedSemanticSearchCitationMetadataAuthor2

Added when the conversation is read, for the viewer and only for a record they can read; never stored. Who wrote the record (an AUTHORED_BY person). Null when none is recorded; absent when it could not be read.

## Example Usage

```typescript
import { PersistedSemanticSearchCitationMetadataAuthor2 } from "@pipeshub-ai/sdk/models";

let value: PersistedSemanticSearchCitationMetadataAuthor2 = {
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