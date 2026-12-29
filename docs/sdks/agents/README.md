# Agents

## Overview

Custom AI agents with specialized capabilities and tool integrations

### Available Operations

* [listAgents](#listagents) - List agents
* [createAgent](#createagent) - Create agent
* [getAgent](#getagent) - Get agent
* [updateAgent](#updateagent) - Update agent
* [deleteAgent](#deleteagent) - Delete agent
* [listAgentArchivedConversationsGrouped](#listagentarchivedconversationsgrouped) - List archived agent conversations grouped by agent
* [listAgentConversationArchives](#listagentconversationarchives) - List archived conversations for an agent
* [uploadAgentConversationChatAttachments](#uploadagentconversationchatattachments) - Upload agent chat attachments
* [deleteAgentConversationChatAttachment](#deleteagentconversationchatattachment) - Delete an agent chat attachment
* [streamAgentConversation](#streamagentconversation) - Create agent conversation with streaming response
* [streamAgentConversationMessage](#streamagentconversationmessage) - Add message to agent conversation with streaming response
* [regenerateAgentConversationMessage](#regenerateagentconversationmessage) - Regenerate agent conversation message
* [forkAgentConversation](#forkagentconversation) - Fork agent conversation from a message
* [cancelAgentConversationStream](#cancelagentconversationstream) - Cancel an in-flight agent chat stream
* [updateAgentConversationMessageFeedback](#updateagentconversationmessagefeedback) - Submit feedback for an agent message
* [addAgentConversationMessage](#addagentconversationmessage) - Add message to agent conversation (non-streaming)
* [archiveAgentConversation](#archiveagentconversation) - Archive an agent conversation
* [unarchiveAgentConversation](#unarchiveagentconversation) - Unarchive an agent conversation
* [updateAgentConversationTitle](#updateagentconversationtitle) - Update agent conversation title
* [deleteAgentConversationById](#deleteagentconversationbyid) - Delete an agent conversation
* [getAgentConversationById](#getagentconversationbyid) - Get agent conversation by ID
* [listAgentConversations](#listagentconversations) - List agent conversations
* [createAgentConversation](#createagentconversation) - Create agent conversation (non-streaming)

## listAgents

Retrieve a paginated list of agents available to the authenticated user.
A connected app with a knowledge limit is shown a knowledge source outside its limit by its id,
without its name or the titles of its folders and files.

**Overview**

Returns agents accessible through direct, team, or org-level permissions.
Search is performed across agent name, description, and tags. Sorting and
pagination are applied by the AI backend and the resulting envelope is
forwarded unchanged by the Node gateway.

**Gateway contract**

The Node route supports only these query params: `page`, `limit`, `search`,
`sort_by`, and `sort_order`.

The Python backend also understands `isDeleted`, but this gateway route
does not forward it, so it is not part of the public API contract here.
Any other query parameter is ignored, not refused.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAgents" method="get" path="/agents" example="success" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.listAgents({});

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsListAgents } from "@pipeshub-ai/sdk/funcs/agents-list-agents.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsListAgents(pipeshub, {});
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsListAgents failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAgentsRequest](../../models/operations/list-agents-request.md)                                                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentListResponse](../../models/agent-list-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500, 502, 503, 504          | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## createAgent

Create a new custom AI agent.

A connected app with a knowledge limit can attach only knowledge its limit covers; any other
source is a 400, as one that does not exist is.

**Overview:**
Agents are specialized AI assistants configured for specific tasks.
They can have custom system prompts, access to specific tools, and
be limited to certain knowledge bases.

**Agent Configuration:**
- **System prompt:** Instructions that define agent behavior
- **Tools:** Capabilities like web search, code execution, etc.
- **Knowledge bases:** Data sources the agent can access
- **Model config:** AI model settings (temperature, max tokens)

**Use Cases:**
- Customer support bot with product knowledge
- Code review assistant with repository access
- HR assistant with policy documents

**Scope:** `agent:write`. The default scope set of a new personal access token leaves it
out; ask for it when creating the token.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="createAgent" method="post" path="/agents/create" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.createAgent({
    name: "Product Support Agent",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsCreateAgent } from "@pipeshub-ai/sdk/funcs/agents-create-agent.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsCreateAgent(pipeshub, {
    name: "Product Support Agent",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsCreateAgent failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.AgentCreateRequest](../../models/agent-create-request.md)                                                                                                              | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentCreateResponse](../../models/agent-create-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getAgent

Retrieve agent details by its unique key.
A connected app with a knowledge limit is shown a knowledge source outside its limit by its id,
without its name or the titles of its folders and files.

**Gateway not-found behavior:**
Unknown `agentKey`, lookup after soft-delete, and other AI-backend failures
that return 404 from the Python query service are surfaced by the Node
gateway as **HTTP 404** with an `ErrorResponse` body. An agent the caller
has no access to (another user's agent that is not shared) is also a
`404`, not a `403`.

The route reads no query parameter; any that is sent is ignored.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getAgent" method="get" path="/agents/{agentKey}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.getAgent({
    agentKey: "customer-support-agent",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsGetAgent } from "@pipeshub-ai/sdk/funcs/agents-get-agent.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsGetAgent(pipeshub, {
    agentKey: "customer-support-agent",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsGetAgent failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetAgentRequest](../../models/operations/get-agent-request.md)                                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetAgentResponse](../../models/get-agent-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## updateAgent

Apply a partial update to an existing agent configuration.

**Gateway contract**

The Node gateway validates the request body via Zod middleware before
forwarding to the Python agent service. The `agentKey` path param and
the request body are both validated. Query parameters are ignored by
the controller, and body fields the validator does not know are dropped
rather than refused. The body may be omitted: an empty update succeeds
and changes nothing.

**Update semantics**

A connected app with a knowledge limit can add only knowledge its limit covers; any other source is a
400. A source already on the agent that its limit does not cover whole stays as it is, whether
`knowledge` names it or not.

Only fields present in the request body are updated. `models` may be
omitted (the agent's existing models are kept), set to an empty array
(clears the agent's models so it falls back to the organization's
default LLM at chat time), or set to a non-empty array. When a
non-empty array is provided, the gateway Zod middleware requires at
least one object entry with `isReasoning: true`.

**Permissions**

The authenticated user must have `can_edit` on the agent (typically the
owner). Turning on `shareWithOrg` for an agent that is not shared also
needs `can_share`. Converting a regular agent into a service-account
agent (changing `isServiceAccount` from `false` to `true`) is limited
to the agent's owner or an organization administrator, because a
service-account agent searches with its creator's access unless it is
bound to a service account (`serviceAccountUserId`). A conversion
may turn on `shareWithOrg` in the same request without `can_share`.
Resending `isServiceAccount: true` for an agent that is already a
service-account agent needs no extra permission. Changing the
`knowledge` of a service-account agent that has no
`serviceAccountUserId` is also limited to its owner or an
administrator, because it searches with its creator's access. What
counts is what the agent can search: resending the same sources with
the same record-group and record limits, in any order or spelling, is
not a change, while adding or removing a source or changing its
limits, including narrowing one, is.

On a service-account agent bound to a service account, an editor who
is neither its owner nor an administrator may keep, narrow or remove a
team connector without an access limit, but not widen or lift its
limit. They may add one only with a limit, to items they can open,
and with access to that connector; adding it whole is the owner's or
an administrator's call, also when it was on the agent before. An
added connector they have no access to is answered with 400, like one
that does not exist.

**Success response**

Returns a lightweight success envelope only. Use
`GET /agents/{agentKey}` to read the persisted agent after an update.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateAgent" method="put" path="/agents/{agentKey}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.updateAgent({
    agentKey: "customer-support-agent",
    body: {
      name: "Renamed Agent",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsUpdateAgent } from "@pipeshub-ai/sdk/funcs/agents-update-agent.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsUpdateAgent(pipeshub, {
    agentKey: "customer-support-agent",
    body: {
      name: "Renamed Agent",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsUpdateAgent failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateAgentRequest](../../models/operations/update-agent-request.md)                                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentUpdateResponse](../../models/agent-update-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## deleteAgent

Soft-delete an agent (tombstone) in the graph database.

**Overview:**
The Python query service marks the agent instance deleted inside a transaction.
List and search endpoints exclude tombstoned agents. Toolsets, tools, and
knowledge linked to the agent are not removed by this call.

**Permissions:**
Only the agent owner may delete (`can_delete` on the permission check).

**Warning:**
All conversations with this agent will become inaccessible.

**Gateway not-found behavior:**
Unknown `agentKey`, deleting an already-deleted agent, deleting another
user's agent that is not shared with the caller, and `GET /agents/{agentKey}`
after delete return **HTTP 404** with an `ErrorResponse` body.

The route reads neither a query nor a body; anything sent is ignored.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteAgent" method="delete" path="/agents/{agentKey}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.deleteAgent({
    agentKey: "customer-support-agent",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsDeleteAgent } from "@pipeshub-ai/sdk/funcs/agents-delete-agent.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsDeleteAgent(pipeshub, {
    agentKey: "customer-support-agent",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsDeleteAgent failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.DeleteAgentRequest](../../models/operations/delete-agent-request.md)                                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentDeleteResponse](../../models/agent-delete-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## listAgentArchivedConversationsGrouped

Returns archived agent conversations for the current user, grouped by
`agentKey`, with pagination over agent groups. Excludes conversations
whose agent was soft-deleted upstream.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAgentArchivedConversationsGrouped" method="get" path="/agents/conversations/show/archives" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.listAgentArchivedConversationsGrouped({});

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsListAgentArchivedConversationsGrouped } from "@pipeshub-ai/sdk/funcs/agents-list-agent-archived-conversations-grouped.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsListAgentArchivedConversationsGrouped(pipeshub, {});
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsListAgentArchivedConversationsGrouped failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAgentArchivedConversationsGroupedRequest](../../models/operations/list-agent-archived-conversations-grouped-request.md)                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentArchivedGroupsResponse](../../models/agent-archived-groups-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## listAgentConversationArchives

Paginated list of the caller's archived conversations for the given agent
key. The `agentKey` is matched against the stored conversations only; the
agent itself is not looked up. On rows the caller does not own, `sharedWith`
is left out.

The query is strict: a parameter not listed here is refused with `400`
(`VALIDATION_ERROR` on `query`, "These fields aren't accepted here").


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAgentConversationArchives" method="get" path="/agents/{agentKey}/conversations/show/archives" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.listAgentConversationArchives({
    agentKey: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsListAgentConversationArchives } from "@pipeshub-ai/sdk/funcs/agents-list-agent-conversation-archives.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsListAgentConversationArchives(pipeshub, {
    agentKey: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsListAgentConversationArchives failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAgentConversationArchivesRequest](../../models/operations/list-agent-conversation-archives-request.md)                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentArchivedConversationListResponse](../../models/agent-archived-conversation-list-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## uploadAgentConversationChatAttachments

Multipart upload of chat attachment files (the MIME types listed on `files`) for
agent chat: up to 10 files, 5 MiB each (25 MiB for a presentation, 50 MiB per upload in all).
Proxies to the AI backend, and answers its refusals in the `ErrorResponse` envelope. A client
that disconnects while the upload is still running cancels it, and what it stored is removed; an
upload that had already finished keeps its attachments, though the client never receives them.
Optional `conversationId` associates uploads with an existing agent thread.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="uploadAgentConversationChatAttachments" method="post" path="/agents/{agentKey}/conversations/attachments/upload" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.uploadAgentConversationChatAttachments({
    agentKey: "<value>",
    body: {
      files: [],
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsUploadAgentConversationChatAttachments } from "@pipeshub-ai/sdk/funcs/agents-upload-agent-conversation-chat-attachments.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsUploadAgentConversationChatAttachments(pipeshub, {
    agentKey: "<value>",
    body: {
      files: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsUploadAgentConversationChatAttachments failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UploadAgentConversationChatAttachmentsRequest](../../models/operations/upload-agent-conversation-chat-attachments-request.md)                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ChatAttachmentUploadResponse](../../models/chat-attachment-upload-response.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| errors.ErrorResponse         | 400, 401, 403, 413, 422, 424 | application/json             |
| errors.ErrorResponse         | 500, 502, 503                | application/json             |
| errors.PipeshubDefaultError  | 4XX, 5XX                     | \*/\*                        |

## deleteAgentConversationChatAttachment

Deletes a previously uploaded attachment by proxying `DELETE` to the query service
(`/api/v1/chat/attachments/{recordId}`). The Node handler always ends the response **without
a JSON body** on success (empty body); the **status code** is the upstream status, or **204**
if none is returned.

On validation failure in the gateway (invalid / blank path params), the response is **400**
with a small JSON error object. Same fire-and-forget semantics as
`DELETE /conversations/attachments/{recordId}` on the client.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteAgentConversationChatAttachment" method="delete" path="/agents/{agentKey}/conversations/attachments/{recordId}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  await pipeshub.agents.deleteAgentConversationChatAttachment({
    agentKey: "<value>",
    recordId: "<id>",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsDeleteAgentConversationChatAttachment } from "@pipeshub-ai/sdk/funcs/agents-delete-agent-conversation-chat-attachment.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsDeleteAgentConversationChatAttachment(pipeshub, {
    agentKey: "<value>",
    recordId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("agentsDeleteAgentConversationChatAttachment failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.DeleteAgentConversationChatAttachmentRequest](../../models/operations/delete-agent-conversation-chat-attachment-request.md)                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500, 502, 503               | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## streamAgentConversation

Start a new conversation with the specified agent and stream the AI
response as Server-Sent Events (SSE). The caller's access to the agent
is checked first; a refusal is a JSON error before the stream opens
and saves no conversation or message.
Then the first user message is saved and forwarded to the upstream
agent backend; subsequent tokens, tool calls, and lifecycle events are
emitted on the open SSE connection.

AG-UI is the sole wire protocol. The request must include
`chatMode`; see `AgentStreamSSEEvent` for the event vocabulary. The
server decides, in this one request, whether the durable agent harness
or the agent loop answers (see `Idempotency-Key`).


### Example Usage

<!-- UsageSnippet language="typescript" operationID="streamAgentConversation" method="post" path="/agents/{agentKey}/conversations/stream" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.streamAgentConversation({
    agentKey: "<value>",
    body: {
      query: "what are some latest tech news?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
          "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
            name: "Hacker news rss",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });

  for await (const event of result) {
    console.log(event);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsStreamAgentConversation } from "@pipeshub-ai/sdk/funcs/agents-stream-agent-conversation.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsStreamAgentConversation(pipeshub, {
    agentKey: "<value>",
    body: {
      query: "what are some latest tech news?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
          "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
            name: "Hacker news rss",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const event of result) {
    console.log(event);
  }
  } else {
    console.log("agentsStreamAgentConversation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.StreamAgentConversationRequest](../../models/operations/stream-agent-conversation-request.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[EventStream<models.AgentStreamSSEEvent>](../../models/.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| errors.ErrorResponse         | 400, 401, 403, 404, 409, 424 | application/json             |
| errors.ErrorResponse         | 500, 503                     | application/json             |
| errors.PipeshubDefaultError  | 4XX, 5XX                     | \*/\*                        |

## streamAgentConversationMessage

Append a user message to an existing agent conversation and stream the
assistant reply over SSE.

AG-UI is the sole wire protocol. The request must include
`chatMode`; see `AgentMessageStreamSSEEvent` for the event
vocabulary. The server decides, in this one request, whether the
durable agent harness or the agent loop answers.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="streamAgentConversationMessage" method="post" path="/agents/{agentKey}/conversations/{conversationId}/messages/stream" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.streamAgentConversationMessage({
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      query: "can you elaborate on the latest headlines?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });

  for await (const event of result) {
    console.log(event);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsStreamAgentConversationMessage } from "@pipeshub-ai/sdk/funcs/agents-stream-agent-conversation-message.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsStreamAgentConversationMessage(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      query: "can you elaborate on the latest headlines?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const event of result) {
    console.log(event);
  }
  } else {
    console.log("agentsStreamAgentConversationMessage failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.StreamAgentConversationMessageRequest](../../models/operations/stream-agent-conversation-message-request.md)                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[EventStream<models.AgentMessageStreamSSEEvent>](../../models/.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| errors.ErrorResponse              | 400, 401, 403, 404, 409, 422, 424 | application/json                  |
| errors.ErrorResponse              | 500, 503                          | application/json                  |
| errors.PipeshubDefaultError       | 4XX, 5XX                          | \*/\*                             |

## regenerateAgentConversationMessage

Regenerate the AI response for a specific message in an agent
conversation and stream the new answer over Server-Sent Events.

**Constraints:**

- Only the last message in the conversation can be regenerated.
- The target message must be of type `bot_response`.

**Request body:**

`chatMode` is required. Other fields are optional and reuse
the original model/context when omitted. The body supports:
- `query` and `attachments` (an edited question and its files, as on the assistant endpoint)
- `filters`
- `chatMode`
- `modelKey`
- `modelName`
- `modelFriendlyName`
- `timezone`
- `currentTime`
- `tools`
- `protocol`
- `agentCapabilities`

**Streaming behavior:**

The response is delivered as an AG-UI `text/event-stream`. Stable
outcomes are `RUN_FINISHED` and `RUN_ERROR`; see
`AgentRegenerateSSEEvent`.

Additional agent/tool lifecycle events may be forwarded by the
backend and should be treated as informational updates.

Validation failures on params/body are returned as normal HTTP `400`
responses before the stream starts. Valid-shape requests that fail
conversation lookup or regenerate rules are reported as
`RUN_ERROR` events after stream initialization.

**Routing (one request)**

The server decides whether the durable agent harness or today's
loop regenerates the answer, as it does for a new message, and the
answer streams on this response either way. On the durable harness
the stored question is asked again, the first `conversation_created`
frame carries the conversation's id and `runId`, and each frame an
SSE `id`: a client whose connection drops follows the same run with
`GET .../runs/{runId}/stream` and `Last-Event-ID`. The body's
`runId` (or `Idempotency-Key`) names the regenerate, so sending it
again streams the same run. A refusal answers its HTTP error before
any SSE byte.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="regenerateAgentConversationMessage" method="post" path="/agents/{agentKey}/conversations/{conversationId}/message/{messageId}/regenerate" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.regenerateAgentConversationMessage({
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
    body: {
      createdAfter: "2025-03-31",
      createdBefore: "2025-03-31",
      modifiedAfter: "2025-03-31",
      modifiedBefore: "2025-03-31",
      answers: "User selections:\n1. \"Which region?\" → EU",
      modelKey: "05438a37-68f2-4641-a8dc-6c47e63278ca",
      modelName: "gpt-5.4-mini",
      modelFriendlyName: "mini",
      chatMode: "quick",
      timezone: "Asia/Calcutta",
      currentTime: new Date("2026-05-11T15:43:21+05:30"),
      tools: [
        "jira.create_issue",
        "confluence.search_content",
      ],
    },
  });

  for await (const event of result) {
    console.log(event);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsRegenerateAgentConversationMessage } from "@pipeshub-ai/sdk/funcs/agents-regenerate-agent-conversation-message.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsRegenerateAgentConversationMessage(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
    body: {
      createdAfter: "2025-03-31",
      createdBefore: "2025-03-31",
      modifiedAfter: "2025-03-31",
      modifiedBefore: "2025-03-31",
      answers: "User selections:\n1. \"Which region?\" → EU",
      modelKey: "05438a37-68f2-4641-a8dc-6c47e63278ca",
      modelName: "gpt-5.4-mini",
      modelFriendlyName: "mini",
      chatMode: "quick",
      timezone: "Asia/Calcutta",
      currentTime: new Date("2026-05-11T15:43:21+05:30"),
      tools: [
        "jira.create_issue",
        "confluence.search_content",
      ],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const event of result) {
    console.log(event);
  }
  } else {
    console.log("agentsRegenerateAgentConversationMessage failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.RegenerateAgentConversationMessageRequest](../../models/operations/regenerate-agent-conversation-message-request.md)                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[EventStream<models.AgentRegenerateSSEEvent>](../../models/.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| errors.ErrorResponse              | 400, 401, 403, 404, 409, 422, 424 | application/json                  |
| errors.ErrorResponse              | 500, 503                          | application/json                  |
| errors.PipeshubDefaultError       | 4XX, 5XX                          | \*/\*                             |

## forkAgentConversation

Copy this agent conversation into a new private chat owned by the
caller, including every message up to and including `messageId`. The
original conversation is left unchanged.

Only the owner of the conversation can fork it, unless collaborative
chats are on, where the rules of `forkConversation` apply. Anyone else
gets 404.

The copy stands on its own. Copied messages keep their text, saved
steps (`parts`) and attachments and are marked `copied: true`, but
they name none of the original's runs: a run's timeline, follow-ups
and activity are read only through the conversation it ran in.
Citations become new documents of the fork's own, so erasing either
conversation leaves the other whole. A collaborator's turn becomes a
placeholder (`foreignTurn: true`). A fork of a conversation on the
durable agent harness stays on it, with a workspace of its own that
starts empty.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="forkAgentConversation" method="post" path="/agents/{agentKey}/conversations/{conversationId}/message/{messageId}/fork" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.forkAgentConversation({
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsForkAgentConversation } from "@pipeshub-ai/sdk/funcs/agents-fork-agent-conversation.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsForkAgentConversation(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsForkAgentConversation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ForkAgentConversationRequest](../../models/operations/fork-agent-conversation-request.md)                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ForkConversationResponse](../../models/fork-conversation-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## cancelAgentConversationStream

Cooperatively stop a `POST /agents/{agentKey}/conversations/stream`
or `.../messages/stream` run that is still generating, using the
`runId` sent when that stream started.

Same synchronous JSON ack contract as the assistant
`POST /conversations/{conversationId}/cancel` — both forward to the
same backend cancellation endpoint, since the run registry is keyed
by `runId` alone.

`cancelled` reports whether a stop request was issued, not whether a
run was actually stopped. With the default shared (key-value backed)
run registry, a `runId` that the answering worker does not hold is
published for whichever worker owns it, and the answer is
`{ cancelled: true }` even when the run already finished or was
never registered. `{ cancelled: false }` is returned for such a
`runId` only when the registry is in-process, or when the stop
request could not be published.

`runId` must belong to a run started on THIS `conversationId` — a
`runId` that exists but was registered under a different
conversation (even one owned by the same caller) is rejected with
`403`, same as a `runId` owned by a different user/org.

**Durable turns**

When the durable agent harness took the turn, this route stops it
too: `runId` may be the one the turn was sent with or the durable
run's own (from `conversation_created`), and the answer is
`{ cancelled: true }` once the cancel is recorded. Closing the
stream does not stop a durable turn; this route does.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="cancelAgentConversationStream" method="post" path="/agents/{agentKey}/conversations/{conversationId}/cancel" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.cancelAgentConversationStream({
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      runId: "e5d40653-b5ed-4342-a031-b88c15731956",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsCancelAgentConversationStream } from "@pipeshub-ai/sdk/funcs/agents-cancel-agent-conversation-stream.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsCancelAgentConversationStream(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      runId: "e5d40653-b5ed-4342-a031-b88c15731956",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsCancelAgentConversationStream failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CancelAgentConversationStreamRequest](../../models/operations/cancel-agent-conversation-stream-request.md)                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CancelAgentConversationStreamResponse](../../models/operations/cancel-agent-conversation-stream-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## updateAgentConversationMessageFeedback

Append structured feedback to a bot-response message in an agent
conversation. Uses the same request body shape as
`updateMessageFeedback` (helpfulness, categories, comments). Feedback
can only be submitted on `bot_response` messages.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateAgentConversationMessageFeedback" method="post" path="/agents/{agentKey}/conversations/{conversationId}/message/{messageId}/feedback" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.updateAgentConversationMessageFeedback({
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
    body: {},
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsUpdateAgentConversationMessageFeedback } from "@pipeshub-ai/sdk/funcs/agents-update-agent-conversation-message-feedback.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsUpdateAgentConversationMessageFeedback(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    messageId: "<value>",
    body: {},
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsUpdateAgentConversationMessageFeedback failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateAgentConversationMessageFeedbackRequest](../../models/operations/update-agent-conversation-message-feedback-request.md)                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.MessageFeedbackUpdateResponse](../../models/message-feedback-update-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## addAgentConversationMessage

Ask a follow-up in an existing agent conversation and wait for the
complete answer. The JSON counterpart of
`POST /agents/{agentKey}/conversations/{conversationId}/messages/stream`.

**How a turn runs**

1. The user's message is saved (in its own short transaction on a
   replica set).
2. The AI backend runs the same agent-loop pipeline as the `/stream`
   route and returns only its final result. No transaction is held
   during this call, and the call is never retried.
3. The answer, citations and status are saved exactly as the
   streaming route saves them, and the updated conversation is
   returned.

Every failure after step 1 is persisted: the conversation ends with
status `Failed`, a `failReason`, and an `error` message, and the
response carries `X-Conversation-Id` so the caller can fetch it.
A run that ends on an error answer (the model provider failed
partway, or the run's spending limit stopped it) is saved exactly as
the streaming route saves it, and is answered with that error's
status, not a success: 400, 403 (no access
to the selected model), 409 (a tool action needs an admin to
reconcile it), 413, 422, 424, 429, 502 or 504. A 4xx carries the
answer's words; a 5xx carries a generic message unless the words
are on PipesHub's reader-safety allowlist (messages written for the
reader), and the answer's words stay in the saved conversation.
Any other 4xx from the AI backend (for example no model
configured) keeps its status and user-facing message; any other 5xx
is a 502 (501, 503 and 504 kept) with a generic message. A successful
AI-service response with no answer, or an answer that could not be
saved, is a 500.

The response arrives only when the whole answer is ready, which can
take minutes for agent runs. Allow a generous client and proxy
timeout, or use the `/stream` variant for interactive clients.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="addAgentConversationMessage" method="post" path="/agents/{agentKey}/conversations/{conversationId}/messages" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.addAgentConversationMessage({
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      query: "can you elaborate on the latest headlines?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsAddAgentConversationMessage } from "@pipeshub-ai/sdk/funcs/agents-add-agent-conversation-message.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsAddAgentConversationMessage(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      query: "can you elaborate on the latest headlines?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsAddAgentConversationMessage failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.AddAgentConversationMessageRequest](../../models/operations/add-agent-conversation-message-request.md)                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.AddAgentConversationMessageResponse](../../models/operations/add-agent-conversation-message-response.md)\>**

### Errors

| Error Type                    | Status Code                   | Content Type                  |
| ----------------------------- | ----------------------------- | ----------------------------- |
| errors.ErrorResponse          | 400, 401, 403                 | application/json              |
| errors.ErrorResponse          | 404, 409, 413, 422, 424       | application/json              |
| errors.RateLimitErrorResponse | 429                           | application/json              |
| errors.ErrorResponse          | 429                           | application/json              |
| errors.ErrorResponse          | 500, 502, 503, 504            | application/json              |
| errors.PipeshubDefaultError   | 4XX, 5XX                      | \*/\*                         |

## archiveAgentConversation

Marks the conversation as archived for the authenticated owner. The route
reads no query parameter and no body; anything sent is ignored.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="archiveAgentConversation" method="post" path="/agents/{agentKey}/conversations/{conversationId}/archive" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.archiveAgentConversation({
    agentKey: "<value>",
    conversationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsArchiveAgentConversation } from "@pipeshub-ai/sdk/funcs/agents-archive-agent-conversation.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsArchiveAgentConversation(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsArchiveAgentConversation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ArchiveAgentConversationRequest](../../models/operations/archive-agent-conversation-request.md)                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationArchiveResponse](../../models/agent-conversation-archive-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## unarchiveAgentConversation

Restores an archived agent conversation to the active list. The route
reads no query parameter and no body; anything sent is ignored.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="unarchiveAgentConversation" method="post" path="/agents/{agentKey}/conversations/{conversationId}/unarchive" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.unarchiveAgentConversation({
    agentKey: "<value>",
    conversationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsUnarchiveAgentConversation } from "@pipeshub-ai/sdk/funcs/agents-unarchive-agent-conversation.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsUnarchiveAgentConversation(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsUnarchiveAgentConversation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UnarchiveAgentConversationRequest](../../models/operations/unarchive-agent-conversation-request.md)                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationUnarchiveResponse](../../models/agent-conversation-unarchive-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## updateAgentConversationTitle

Updates the display title for an agent conversation owned by the caller.

The controller looks up the conversation by `_id`, `orgId`, `userId`,
`agentKey`, and `isDeleted: false`.

The request body uses the shared title validator (`1..200` chars) and the
title is trimmed before it is saved; a whitespace-only title is refused
with `400` (`VALIDATION_ERROR`). Unknown body fields are dropped and query
parameters are ignored.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateAgentConversationTitle" method="patch" path="/agents/{agentKey}/conversations/{conversationId}/title" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.updateAgentConversationTitle({
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      title: "ABC News Follow-up",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsUpdateAgentConversationTitle } from "@pipeshub-ai/sdk/funcs/agents-update-agent-conversation-title.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsUpdateAgentConversationTitle(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
    body: {
      title: "ABC News Follow-up",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsUpdateAgentConversationTitle failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateAgentConversationTitleRequest](../../models/operations/update-agent-conversation-title-request.md)                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationTitleUpdateResponse](../../models/agent-conversation-title-update-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## deleteAgentConversationById

Deletes an agent conversation owned by the authenticated user and
schedules the erasure of everything stored for it, as
`DELETE /conversations/{conversationId}` does.

The controller scopes the lookup by `_id`, `orgId`, `userId`, and
`agentKey`. If no matching writable conversation is found, the route answers
`404` (`CONVERSATION_NOT_FOUND`): a conversation that does not exist, belongs
to a different `agentKey`, or was already deleted.

**Artifacts:** before the conversation is marked deleted, every artifact
the caller created in it is deleted for good (every version and stored
file). Artifacts another participant created stay theirs. If the cleanup
cannot be done the conversation is left in place and the error is
returned (for example 503); repeating the request finishes it.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteAgentConversationById" method="delete" path="/agents/{agentKey}/conversations/{conversationId}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.deleteAgentConversationById({
    agentKey: "<value>",
    conversationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsDeleteAgentConversationById } from "@pipeshub-ai/sdk/funcs/agents-delete-agent-conversation-by-id.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsDeleteAgentConversationById(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsDeleteAgentConversationById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.DeleteAgentConversationByIdRequest](../../models/operations/delete-agent-conversation-by-id-request.md)                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationDeleteResponse](../../models/agent-conversation-delete-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 502                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getAgentConversationById

Returns the conversation with one page of its messages and filter metadata.

**Message Pagination:**

Messages are paginated newest-first: `page=1` returns the most recent
batch. Increment `page` to load older batches (used by the infinite-scroll
"load older messages" feature).

- `page`: Page number (default: 1)
- `limit`: Messages per page (default: 20, max: 100)

The messages are not filtered: `startDate`, `endDate` and
`messageType` are accepted and have no effect.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getAgentConversationById" method="get" path="/agents/{agentKey}/conversations/{conversationId}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.getAgentConversationById({
    agentKey: "<value>",
    conversationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsGetAgentConversationById } from "@pipeshub-ai/sdk/funcs/agents-get-agent-conversation-by-id.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsGetAgentConversationById(pipeshub, {
    agentKey: "<value>",
    conversationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsGetAgentConversationById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetAgentConversationByIdRequest](../../models/operations/get-agent-conversation-by-id-request.md)                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationDetailResponse](../../models/agent-conversation-detail-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## listAgentConversations

Paginated list of conversations for the agent (owned and shared-with-me),
excluding archived threads.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAgentConversations" method="get" path="/agents/{agentKey}/conversations" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.listAgentConversations({
    agentKey: "<value>",
    startDate: "2026-05-26T00:00:00.000Z",
    endDate: "2026-05-27T00:00:00.000Z",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsListAgentConversations } from "@pipeshub-ai/sdk/funcs/agents-list-agent-conversations.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsListAgentConversations(pipeshub, {
    agentKey: "<value>",
    startDate: "2026-05-26T00:00:00.000Z",
    endDate: "2026-05-27T00:00:00.000Z",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsListAgentConversations failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAgentConversationsRequest](../../models/operations/list-agent-conversations-request.md)                                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.AgentConversationListResponse](../../models/agent-conversation-list-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## createAgentConversation

Start a conversation with an agent and wait for the complete answer.
The JSON counterpart of `POST /agents/{agentKey}/conversations/stream`.

**How a turn runs**

0. The caller's access to the agent is checked. A refusal (404, or
   503 when the agent check cannot be
   answered) saves no conversation or message and sends no
   `X-Conversation-Id`.
1. The user's message is saved (in its own short transaction on a
   replica set).
2. The AI backend runs the same agent-loop pipeline as the `/stream`
   route and returns only its final result. No transaction is held
   during this call, and the call is never retried.
3. The answer, citations and status are saved exactly as the
   streaming route saves them, and the updated conversation is
   returned.

Every failure after step 1 is persisted: the conversation ends with
status `Failed`, a `failReason`, and an `error` message, and the
response carries `X-Conversation-Id` so the caller can fetch it.
A run that ends on an error answer (the model provider failed
partway, or the run's spending limit stopped it) is saved exactly as
the streaming route saves it, and is answered with that error's
status, not a success: 400, 403 (no access
to the selected model), 409 (a tool action needs an admin to
reconcile it), 413, 422, 424, 429, 502 or 504. A 4xx carries the
answer's words; a 5xx carries a generic message unless the words
are on PipesHub's reader-safety allowlist (messages written for the
reader), and the answer's words stay in the saved conversation.
Any other 4xx from the AI backend (for example no model
configured) keeps its status and user-facing message; any other 5xx
is a 502 (501, 503 and 504 kept) with a generic message. A successful
AI-service response with no answer, or an answer that could not be
saved, is a 500.

The response arrives only when the whole answer is ready, which can
take minutes for agent runs. Allow a generous client and proxy
timeout, or use the `/stream` variant for interactive clients.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="createAgentConversation" method="post" path="/agents/{agentKey}/conversations" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.agents.createAgentConversation({
    agentKey: "<value>",
    body: {
      query: "what are some latest tech news?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
          "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
            name: "Hacker news rss",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { agentsCreateAgentConversation } from "@pipeshub-ai/sdk/funcs/agents-create-agent-conversation.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await agentsCreateAgentConversation(pipeshub, {
    agentKey: "<value>",
    body: {
      query: "what are some latest tech news?",
      filters: {
        apps: [
          "2605c882-61d4-4aa2-b480-a68c957c151d",
          "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
          "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
        ],
        kb: [
          "8747da12-4724-4a95-ac92-827b88d79647",
        ],
      },
      appliedFilters: {
        apps: [
          {
            id: "2605c882-61d4-4aa2-b480-a68c957c151d",
            name: "US Headlines, abcnews",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "ed6d6cc4-70bd-4838-9aeb-488e910c833a",
            name: "ABC News RSS",
            nodeType: "app",
            connector: "RSS",
          },
          {
            id: "aeab9ddc-fb9b-47c8-ad98-bd4744e19555",
            name: "Hacker news rss",
            nodeType: "app",
            connector: "RSS",
          },
        ],
        kb: [
          {
            id: "8747da12-4724-4a95-ac92-827b88d79647",
            name: "Siddhant Ota's Private",
            nodeType: "recordGroup",
            connector: "KB",
          },
        ],
      },
      chatMode: "quick",
      modelKey: "5c1832f4-fa19-4167-b913-307fad3a6551",
      modelName: "gpt-5.6-luna",
      modelFriendlyName: "GPT 5.4 mini",
      timezone: "Asia/Kolkata",
      currentTime: new Date("2026-05-19T12:58:01+05:30"),
      tools: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("agentsCreateAgentConversation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateAgentConversationRequest](../../models/operations/create-agent-conversation-request.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CreateAgentConversationResponse](../../models/operations/create-agent-conversation-response.md)\>**

### Errors

| Error Type                    | Status Code                   | Content Type                  |
| ----------------------------- | ----------------------------- | ----------------------------- |
| errors.ErrorResponse          | 400, 401, 403, 409            | application/json              |
| errors.ErrorResponse          | 404, 413, 422, 424            | application/json              |
| errors.RateLimitErrorResponse | 429                           | application/json              |
| errors.ErrorResponse          | 429                           | application/json              |
| errors.ErrorResponse          | 500, 502, 503, 504            | application/json              |
| errors.PipeshubDefaultError   | 4XX, 5XX                      | \*/\*                         |