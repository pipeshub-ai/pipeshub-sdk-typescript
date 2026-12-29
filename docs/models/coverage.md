# Coverage

Whether the search covered everything it could have.

## Example Usage

```typescript
import { Coverage } from "@pipeshub-ai/sdk/models";

let value: Coverage = {};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `complete`                                                                       | *boolean*                                                                        | :heavy_minus_sign:                                                               | `false` when a time limit, a size limit or a failed source cut the search short. |
| `note`                                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | What was missed, in plain words.                                                 |