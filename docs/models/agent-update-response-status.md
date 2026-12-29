# AgentUpdateResponseStatus

`partial_success`: the edit was saved but publishing it failed; it stays a draft

## Example Usage

```typescript
import { AgentUpdateResponseStatus } from "@pipeshub-ai/sdk/models";

let value: AgentUpdateResponseStatus = "success";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"success" | "partial_success" | Unrecognized<string>
```