# ConnectorInstanceAccessLimit

Set when only some people may open the connector: CREATOR its creator,
ORG the members of its organization, NONE nobody. A member is never listed a limited
connector its limit refuses; an admin sees every one with this field.


## Example Usage

```typescript
import { ConnectorInstanceAccessLimit } from "@pipeshub-ai/sdk/models";

let value: ConnectorInstanceAccessLimit = "CREATOR";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"CREATOR" | "ORG" | "NONE" | Unrecognized<string>
```