# ConversationModelInfo

AI model configuration recorded against a conversation or message.

## Example Usage

```typescript
import { ConversationModelInfo } from "@pipeshub-ai/sdk/models";

let value: ConversationModelInfo = {};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `modelKey`                                                                                           | *string*                                                                                             | :heavy_minus_sign:                                                                                   | Stable identifier of the configured model record                                                     |
| `modelName`                                                                                          | *string*                                                                                             | :heavy_minus_sign:                                                                                   | Provider-facing model name (e.g. `gpt-5.6-luna`)                                                     |
| `modelProvider`                                                                                      | *string*                                                                                             | :heavy_minus_sign:                                                                                   | Provider key (e.g. `openai`, `anthropic`)                                                            |
| `modelFriendlyName`                                                                                  | *string*                                                                                             | :heavy_minus_sign:                                                                                   | Human-readable display name                                                                          |
| `chatMode`                                                                                           | *string*                                                                                             | :heavy_minus_sign:                                                                                   | Chat mode used for this turn (e.g. `quick`, `internal_search`)                                       |
| `reasoningEffort`                                                                                    | [models.ConversationModelInfoReasoningEffort](../models/conversation-model-info-reasoning-effort.md) | :heavy_minus_sign:                                                                                   | Reasoning effort requested for the turn, when one was set.                                           |
| `modelNote`                                                                                          | *string*                                                                                             | :heavy_minus_sign:                                                                                   | On an answer, a short note the AI service added about the model that answered.                       |