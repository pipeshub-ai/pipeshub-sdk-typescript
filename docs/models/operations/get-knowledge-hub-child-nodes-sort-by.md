# GetKnowledgeHubChildNodesSortBy

Field to sort results by. Omitted → default `updatedAt`.
`type` and `origin` list by name where the graph store keeps no such order.
Any other value is answered `400` ("Invalid sort_by: ...").


## Example Usage

```typescript
import { GetKnowledgeHubChildNodesSortBy } from "@pipeshub-ai/sdk/models/operations";

let value: GetKnowledgeHubChildNodesSortBy = "origin";
```

## Values

```typescript
"name" | "createdAt" | "updatedAt" | "size" | "type" | "origin"
```