# ConnectorInstanceListScope

Scope determines visibility and access control for connectors:

- `team` - Available to all users in the organization (admin-only creation)
- `personal` - Private to the creating user only


## Example Usage

```typescript
import { ConnectorInstanceListScope } from "@pipeshub-ai/sdk/models/operations";

let value: ConnectorInstanceListScope = "team";
```

## Values

```typescript
"team" | "personal"
```