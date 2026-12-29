# AgentHarnessConversationRunState

ADR-UI-01 D2 (contract `conversation-run-state.schema.json`): a durable conversation's run state on the
caller's list. `runState`: `working` while any run of it runs, `needs_you` while one of the caller's own
runs or jobs in it waits on them (`needsYou`); `finishedUnseen`: one of the caller's runs ended after their
`seenUpTo` mark (`PUT …/seen`). A conversation never marked has nothing unseen.


## Example Usage

```typescript
import { AgentHarnessConversationRunState } from "@pipeshub-ai/sdk/models";

let value: AgentHarnessConversationRunState = {
  activeRun: {
    runId: "<id>",
    status: "<value>",
  },
  runState: "working",
  needsYou: true,
  finishedUnseen: false,
  seenUpTo: 212085,
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `activeRun`                                 | [models.ActiveRun](../models/active-run.md) | :heavy_check_mark:                          | N/A                                         |
| `runState`                                  | [models.RunState](../models/run-state.md)   | :heavy_check_mark:                          | N/A                                         |
| `needsYou`                                  | *boolean*                                   | :heavy_check_mark:                          | N/A                                         |
| `finishedUnseen`                            | *boolean*                                   | :heavy_check_mark:                          | N/A                                         |
| `seenUpTo`                                  | *number*                                    | :heavy_check_mark:                          | When the caller last opened it (epoch ms)   |