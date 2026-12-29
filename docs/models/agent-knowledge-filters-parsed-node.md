# AgentKnowledgeFiltersParsedNode

## Example Usage

```typescript
import { AgentKnowledgeFiltersParsedNode } from "@pipeshub-ai/sdk/models";

let value: AgentKnowledgeFiltersParsedNode = {
  id: "<id>",
  nodeType: "<value>",
};
```

## Fields

| Field                                                                                                                                         | Type                                                                                                                                          | Required                                                                                                                                      | Description                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                          | *string*                                                                                                                                      | :heavy_check_mark:                                                                                                                            | N/A                                                                                                                                           |
| `name`                                                                                                                                        | *string*                                                                                                                                      | :heavy_minus_sign:                                                                                                                            | Left out on GET when the source's access limit refuses a viewer who<br/>is not an admin. On update, the stored title is kept for such an editor.<br/> |
| `nodeType`                                                                                                                                    | *string*                                                                                                                                      | :heavy_check_mark:                                                                                                                            | `recordGroup`, `folder` or `record`.                                                                                                          |