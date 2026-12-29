# Locality

Present when the admin declared the model local: it runs on a model server on this deployment's private network. On such a model the model thinks only when a reasoning effort was chosen (by the user, the agent or the model's own default), or by the Private AI mode's own default when none was: `gpu_large` defaults to `high`, `cpu` and `gpu_small` to off.

## Example Usage

```typescript
import { Locality } from "@pipeshub-ai/sdk/models/operations";

let value: Locality = "local";
```

## Values

```typescript
"local"
```