# AgentHarnessSessionRepositoryRequest

GIT-FLOW (WP-26): the GitHub repository a conversation's coding engine works on. v1 takes a GitHub repository's https URL only. `toolsetInstanceId` names one of the caller's GitHub toolset connections (theirs, or the organization's they may use), checked against the toolset store with the caller's own credential, never trusted from the client.

## Example Usage

```typescript
import { AgentHarnessSessionRepositoryRequest } from "@pipeshub-ai/sdk/models";

let value: AgentHarnessSessionRepositoryRequest = {
  url: "https://github.com/acme/widgets",
  toolsetInstanceId: "<id>",
};
```

## Fields

| Field                                                                                                           | Type                                                                                                            | Required                                                                                                        | Description                                                                                                     | Example                                                                                                         |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `url`                                                                                                           | *string*                                                                                                        | :heavy_check_mark:                                                                                              | https://github.com/{owner}/{name}; any other host or shape is refused 400 AGENT_HARNESS_REPOSITORY_NOT_GITHUB   | https://github.com/acme/widgets                                                                                 |
| `baseRef`                                                                                                       | *string*                                                                                                        | :heavy_minus_sign:                                                                                              | The branch the session branch starts from and its pull request targets; absent: the repository's default branch |                                                                                                                 |
| `toolsetInstanceId`                                                                                             | *string*                                                                                                        | :heavy_check_mark:                                                                                              | N/A                                                                                                             |                                                                                                                 |