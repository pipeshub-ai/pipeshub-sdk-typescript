# ConnectorRegistryScope

Scope determines visibility and access control for connectors:

- `team` - Available to all users in the organization (admin-only creation)
- `personal` - Private to the creating user only


## Example Usage

```typescript
import { ConnectorRegistryScope } from "@pipeshub-ai/sdk/models/operations";

let value: ConnectorRegistryScope = "team";
```

## Values

```typescript
"team" | "personal"
```