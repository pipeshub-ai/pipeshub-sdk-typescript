# KnowledgeAccessLimit

The connector's access limit. When it refuses a viewer who is not an
admin, `name` and `displayName` are the connector id and the saved
node titles in `filters` and `filtersParsed` are left out.


## Example Usage

```typescript
import { KnowledgeAccessLimit } from "@pipeshub-ai/sdk/models";

let value: KnowledgeAccessLimit = "NONE";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"CREATOR" | "ORG" | "NONE" | Unrecognized<string>
```