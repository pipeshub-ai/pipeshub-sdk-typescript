# GetKnowledgeHubChildNodesServiceUnavailableError

The database could not answer this listing right now (nothing is wrong with the request): other requests
were using the memory it needs, or the graph store lost its connection, timed out or is restarting. Retry
after `Retry-After` seconds; the web app retries by itself. The body is the gateway's own busy message, or
"We couldn't reach PipesHub's database just now. Please try again in a few seconds." when the store could
not be reached.


## Example Usage

```typescript
import { GetKnowledgeHubChildNodesServiceUnavailableError } from "@pipeshub-ai/sdk/models/errors";

// No examples available for this model
```

## Fields

| Field                                                                                                                                             | Type                                                                                                                                              | Required                                                                                                                                          | Description                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `error`                                                                                                                                           | [operations.GetKnowledgeHubChildNodesServiceUnavailableError](../../models/operations/get-knowledge-hub-child-nodes-service-unavailable-error.md) | :heavy_check_mark:                                                                                                                                | N/A                                                                                                                                               |