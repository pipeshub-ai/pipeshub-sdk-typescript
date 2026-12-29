# ExpiryDays

Token lifetime in days. Defaults to `30` if omitted. Any other
value, including `"never"`, `null` and the string `"30"`, is a
`400` validation error. Tokens created earlier keep the
expiry they were issued with.


## Example Usage

```typescript
import { ExpiryDays } from "@pipeshub-ai/sdk/models";

let value: ExpiryDays = 30;
```

## Values

```typescript
7 | 30 | 90 | 365
```