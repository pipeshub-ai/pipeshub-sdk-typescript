# LastSyncOutcome

How the last sync run ended. `partial`: the sync ran to the end, but could not read all of the source or could not remove what is gone there.

## Example Usage

```typescript
import { LastSyncOutcome } from "@pipeshub-ai/sdk/models";

let value: LastSyncOutcome = "failed";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"succeeded" | "partial" | "failed" | "stopped" | "skipped" | Unrecognized<string>
```