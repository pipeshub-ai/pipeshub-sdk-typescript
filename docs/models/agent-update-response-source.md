# AgentUpdateResponseSource

`migration`: version 1 of an agent made before versions (GA-01)

## Example Usage

```typescript
import { AgentUpdateResponseSource } from "@pipeshub-ai/sdk/models";

let value: AgentUpdateResponseSource = "rollback";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"publish" | "rollback" | "migration" | Unrecognized<string>
```