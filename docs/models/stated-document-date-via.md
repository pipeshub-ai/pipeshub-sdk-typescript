# StatedDocumentDateVia

How statedDocumentDate was stated: `user` through a person's session or
personal access token, `app` through an app or service token.


## Example Usage

```typescript
import { StatedDocumentDateVia } from "@pipeshub-ai/sdk/models";

let value: StatedDocumentDateVia = "user";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"user" | "app" | Unrecognized<string>
```