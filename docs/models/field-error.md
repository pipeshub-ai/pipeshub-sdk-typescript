# FieldError

## Example Usage

```typescript
import { FieldError } from "@pipeshub-ai/sdk/models";

let value: FieldError = {
  field: "name",
  message: "Name must be at most 100 characters.",
  code: "TOO_BIG",
};
```

## Fields

| Field                                                                     | Type                                                                      | Required                                                                  | Description                                                               | Example                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `field`                                                                   | *string*                                                                  | :heavy_check_mark:                                                        | Request body property, dot-separated when nested (`name`, `settings.url`) | name                                                                      |
| `message`                                                                 | *string*                                                                  | :heavy_check_mark:                                                        | N/A                                                                       | Name must be at most 100 characters.                                      |
| `code`                                                                    | *string*                                                                  | :heavy_minus_sign:                                                        | N/A                                                                       | TOO_BIG                                                                   |