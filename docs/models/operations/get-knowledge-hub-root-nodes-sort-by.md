# GetKnowledgeHubRootNodesSortBy

Field to sort results by. Omitted → default `updatedAt`.
`type` and `origin` list by name where the graph store keeps no such order.
Any other value is answered `400` ("Invalid sort_by: ...").


## Example Usage

```typescript
import { GetKnowledgeHubRootNodesSortBy } from "@pipeshub-ai/sdk/models/operations";

let value: GetKnowledgeHubRootNodesSortBy = "size";
```

## Values

```typescript
"name" | "createdAt" | "updatedAt" | "size" | "type" | "origin"
```