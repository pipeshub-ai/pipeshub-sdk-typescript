# AgentStreamCreateConversationRequestChatMode

Execution mode. The server routes each turn: `quick`, `auto`,
`react` and `deep` run on the durable agent harness when it is on
for the organization; `planExecute` (old name `verification`) on
the agent loop. Required on the `/stream` route; optional on the
non-streaming route.


## Example Usage

```typescript
import { AgentStreamCreateConversationRequestChatMode } from "@pipeshub-ai/sdk/models";

let value: AgentStreamCreateConversationRequestChatMode = "auto";
```

## Values

```typescript
"quick" | "auto" | "react" | "deep" | "planExecute" | "verification"
```