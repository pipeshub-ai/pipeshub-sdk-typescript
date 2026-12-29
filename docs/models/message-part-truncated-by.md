# MessagePartTruncatedBy

On the final `text` part (BUDGETEND): the run's work was cut short, and the answer is what it
had gathered. The chat shows a notice. The values are those of `truncatedBy` on `Message`.


## Example Usage

```typescript
import { MessagePartTruncatedBy } from "@pipeshub-ai/sdk/models";

let value: MessagePartTruncatedBy = "turns";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"budget" | "turns" | "time" | "stall" | "provider" | "engine_error" | "secret_blocked" | Unrecognized<string>
```