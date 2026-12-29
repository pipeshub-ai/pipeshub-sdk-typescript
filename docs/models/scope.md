# Scope

An action's instance: the organization's (`org`), or one person's
own (`personal`, only they can connect it); `userCanConnect` says
whether the requester can.
`unknown` when its owner could not be read: nobody is offered
Connect. MCP servers always read `org`. An answer saved before
scopes has none.


## Example Usage

```typescript
import { Scope } from "@pipeshub-ai/sdk/models";

let value: Scope = "org";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"org" | "personal" | "unknown" | Unrecognized<string>
```