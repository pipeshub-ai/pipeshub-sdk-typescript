# MessagePartModel

On a `sub_agent` part (MA1): the model the sub-agent calls, its role's or the one it
inherited from its parent. Absent when the run's journal names none.


## Example Usage

```typescript
import { MessagePartModel } from "@pipeshub-ai/sdk/models";

let value: MessagePartModel = {
  provider: "<value>",
  model: "Explorer",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `provider`         | *string*           | :heavy_check_mark: | N/A                |
| `model`            | *string*           | :heavy_check_mark: | N/A                |