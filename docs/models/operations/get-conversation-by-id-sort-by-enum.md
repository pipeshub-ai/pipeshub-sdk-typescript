# GetConversationByIdSortByEnum

How the page's messages are ordered. `createdAt`, the default,
keeps the order the messages are stored in, which is the order of
the conversation. Their timestamps are not compared: in a private
copy of a shared chat, the stand-in for another person's turn
carries the time of the copy. `messageType` and `content` sort
the page by that field.


## Example Usage

```typescript
import { GetConversationByIdSortByEnum } from "@pipeshub-ai/sdk/models/operations";

let value: GetConversationByIdSortByEnum = "content";
```

## Values

```typescript
"createdAt" | "messageType" | "content"
```