# GrepMatch

One matching line.

## Example Usage

```typescript
import { GrepMatch } from "@pipeshub-ai/sdk/models";

let value: GrepMatch = {};
```

## Fields

| Field                                                                                               | Type                                                                                                | Required                                                                                            | Description                                                                                         |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `line`                                                                                              | *number*                                                                                            | :heavy_minus_sign:                                                                                  | Line number. A source file's own number for code, otherwise a count over the record's indexed text. |
| `text`                                                                                              | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The matching line, cut at 400 characters.                                                           |
| `before`                                                                                            | *string*[]                                                                                          | :heavy_minus_sign:                                                                                  | Lines before the match, nearest last.                                                               |
| `after`                                                                                             | *string*[]                                                                                          | :heavy_minus_sign:                                                                                  | Lines after the match, nearest first.                                                               |
| `symbol`                                                                                            | [models.Symbol](../models/symbol.md)                                                                | :heavy_minus_sign:                                                                                  | The smallest function, method or class around the line. Present for code records only.              |
| `citation`                                                                                          | [models.GrepMatchCitation](../models/grep-match-citation.md)                                        | :heavy_minus_sign:                                                                                  | Where to read the line again, for example with `GET /connectors/record/{recordId}/content`.         |