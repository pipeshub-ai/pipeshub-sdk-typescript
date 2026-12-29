# AgentConversationListItemRole

The caller's role in the conversation, read from its owner and shares.

## Example Usage

```typescript
import { AgentConversationListItemRole } from "@pipeshub-ai/sdk/models";

let value: AgentConversationListItemRole = "collaborator";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"owner" | "collaborator" | "viewer" | Unrecognized<string>
```