# ConversationRole

Computed per request. The requester's role: `owner`; a `write`
share is `collaborator`, a `read` share (or no share, such as a
project member) is `viewer`.


## Example Usage

```typescript
import { ConversationRole } from "@pipeshub-ai/sdk/models/operations";

let value: ConversationRole = "viewer";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"owner" | "collaborator" | "viewer" | Unrecognized<string>
```