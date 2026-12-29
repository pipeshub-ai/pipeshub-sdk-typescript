# Problem

`not_configured`: no credentials yet. `not_authenticated`: set up but
not signed in. `not_found`: the MCP server was removed.


## Example Usage

```typescript
import { Problem } from "@pipeshub-ai/sdk/models";

let value: Problem = "not_configured";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"not_configured" | "not_authenticated" | "not_found" | Unrecognized<string>
```