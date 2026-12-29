# ConnectorScope

Scope determines visibility and access control for connectors:

- `team` - Available to all users in the organization (admin-only creation)
- `personal` - Private to the creating user only


## Example Usage

```typescript
import { ConnectorScope } from "@pipeshub-ai/sdk/models";

let value: ConnectorScope = "team";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"team" | "personal" | Unrecognized<string>
```