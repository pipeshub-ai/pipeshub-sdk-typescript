# AgentConversationDetailMessageTruncatedBy

Set on an answer whose run was cut short (BUDGETEND) and answered from what it had gathered:
the spending limit (`budget`), the turn limit (`turns`) or the working time (`time`) ran out,
its steps repeated without progress (`stall`), a model provider stayed unavailable
(`provider`), the coding engine ended on an error of its own (`engine_error`), or a model
request was blocked because it looked like it carried a secret (`secret_blocked`). The web
app and the Slack bot show a notice with the answer.


## Example Usage

```typescript
import { AgentConversationDetailMessageTruncatedBy } from "@pipeshub-ai/sdk/models";

let value: AgentConversationDetailMessageTruncatedBy = "secret_blocked";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"budget" | "turns" | "time" | "stall" | "provider" | "engine_error" | "secret_blocked" | Unrecognized<string>
```