# AgentEngineProfile

Makes the agent run on an engine with this narrowing of the org's
engine profile (absent or null: the agent's own loop). Checked on
write: an invalid narrowing is refused 400 `ENGINE_PROFILE_INVALID`,
one that asks for more than the org's ceiling 400
`ENGINE_PROFILE_WIDENING` naming the dimension, and an unreadable
ceiling 503. Every run checks it again at admission, and a run whose
engine has no image the sandbox broker can find or pull is refused 409
`AGENT_HARNESS_ENGINE_UNAVAILABLE`.


## Example Usage

```typescript
import { AgentEngineProfile } from "@pipeshub-ai/sdk/models";

let value: AgentEngineProfile = {};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `engines`                                                                                      | *string*[]                                                                                     | :heavy_minus_sign:                                                                             | Engines admitted, by kind or kind@version.                                                     |
| `mode`                                                                                         | [models.AgentEngineProfileMode](../models/agent-engine-profile-mode.md)                        | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `isolationMin`                                                                                 | [models.IsolationMin](../models/isolation-min.md)                                              | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `egress`                                                                                       | *string*                                                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `tools`                                                                                        | [models.Tools](../models/tools.md)                                                             | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `limits`                                                                                       | [models.Limits](../models/limits.md)                                                           | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `subAgents`                                                                                    | [models.SubAgents](../models/sub-agents.md)                                                    | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `reasoningEffort`                                                                              | [models.AgentEngineProfileReasoningEffort](../models/agent-engine-profile-reasoning-effort.md) | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `approvals`                                                                                    | [models.Approvals](../models/approvals.md)                                                     | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `skills`                                                                                       | *string*[]                                                                                     | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `accountKinds`                                                                                 | [models.AccountKind](../models/account-kind.md)[]                                              | :heavy_minus_sign:                                                                             | The account kinds engine runs may reach models with (A1); a subset of the layer above.         |