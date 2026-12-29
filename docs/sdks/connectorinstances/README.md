# ConnectorInstances

## Overview

Create, manage, and delete connector instances for your organization

### Available Operations

* [listConnectorInstances](#listconnectorinstances) - List connector instances
* [createConnectorInstance](#createconnectorinstance) - Create connector instance
* [getConnectorInstance](#getconnectorinstance) - Get connector instance
* [deleteConnectorInstance](#deleteconnectorinstance) - Delete connector instance
* [getConnectorDeletionStatus](#getconnectordeletionstatus) - Get how far a connector's removal has got
* [getConnectorStats](#getconnectorstats) - Get connector statistics
* [resyncConnector](#resyncconnector) - Resync connector
* [stopConnectorSync](#stopconnectorsync) - Stop the running sync for a connector

## listConnectorInstances

Get all configured connector instances for your organization.

**Overview:**

Returns instances created by users, filtered by scope and permissions.
Team-scope connectors are visible to all org users. Personal connectors
are only visible to their creators, not even to admins. Knowledge bases
(instances of type `KB`) are not listed here. A connected app with a knowledge
limit gets only the instances its limit names, and the totals count only those.

**Instance States:**

- **isConfigured:** All required settings are complete
- **isAuthenticated:** OAuth flow complete or credentials valid
- **isActive:** Connector is enabled for sync/agent
- **desktopOnline:** Owner device's desktop app connected (Local FS only)
- **ownerDeviceId / ownerDeviceName:** Desktop device that owns the connector, set on first enable (Local FS only)


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listConnectorInstances" method="get" path="/connectors" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.listConnectorInstances({});

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesListConnectorInstances } from "@pipeshub-ai/sdk/funcs/connector-instances-list-connector-instances.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesListConnectorInstances(pipeshub, {});
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesListConnectorInstances failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListConnectorInstancesRequest](../../models/operations/list-connector-instances-request.md)                                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListConnectorInstancesResponse](../../models/operations/list-connector-instances-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## createConnectorInstance

Create a connector instance from a registry type.

**Body:**

Put the auth fields the registry schema lists for `authType` in `config.auth`,
flat, and the connector's own sync settings in `config.sync`. A connector that needs no
OAuth sign-in is configured on creation.

**OAuth:**

The OAuth app's credentials may be sent in `config.auth`: the app is saved and linked.
On a team connector (admins only) it is the organization's app. On a personal connector it is the
caller's own app, admins included: only they can list, link, change or sign in with it, every
required OAuth field (the client secret too) must be sent, and an address field must be a public
`https://` address. Otherwise send `config.auth.oauthConfigId` to use a saved
app: an organization app, or on a personal connector one of the caller's own. Someone else's own
app answers like one that does not exist. A non-admin must send one or the other.
Send `baseUrl`: the provider redirects to `{baseUrl}/{redirectUri}`.

**Scope Permissions:**

- `team` scope requires admin privileges
- `personal` scope available to all users

**Next Steps After Creation:**

1. OAuth only: `GET /{id}/oauth/authorize`, then `GET /oauth/callback`
2. Optionally set sync and filters via `PUT /{id}/config/filters-sync`
3. Turn sync on via `POST /{id}/toggle`

**Tokens:** with an OAuth access token or a personal access token, only `connectorType`,
`instanceName`, `scope`, `authType` and `config.sync` / `config.filters` may be sent, and
`config.auth` only when empty; any other key gets `403`. Sending credentials needs an
interactive user session.


### Example Usage: confluence

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="confluence" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "confluence",
    instanceName: "My Confluence",
    scope: "personal",
    authType: "API_TOKEN",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "confluence",
    instanceName: "My Confluence",
    scope: "personal",
    authType: "API_TOKEN",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: googleDrive

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="googleDrive" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "google-drive",
    instanceName: "Company Google Drive",
    scope: "team",
    authType: "OAUTH_ADMIN_CONSENT",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "google-drive",
    instanceName: "Company Google Drive",
    scope: "team",
    authType: "OAUTH_ADMIN_CONSENT",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: jiraNewOAuthApp

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="jiraNewOAuthApp" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "Jira",
    instanceName: "Engineering Jira",
    scope: "team",
    authType: "OAUTH",
    config: {
      auth: {
        oauthInstanceName: "Atlassian app",
        "clientId": "your-atlassian-client-id",
        "clientSecret": "your-atlassian-client-secret",
      },
    },
    baseUrl: "https://pipeshub.example.com",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "Jira",
    instanceName: "Engineering Jira",
    scope: "team",
    authType: "OAUTH",
    config: {
      auth: {
        oauthInstanceName: "Atlassian app",
        "clientId": "your-atlassian-client-id",
        "clientSecret": "your-atlassian-client-secret",
      },
    },
    baseUrl: "https://pipeshub.example.com",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: jiraPersonal

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="jiraPersonal" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "Jira Cloud Personal",
    instanceName: "My Jira",
    scope: "personal",
    authType: "API_TOKEN",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "Jira Cloud Personal",
    instanceName: "My Jira",
    scope: "personal",
    authType: "API_TOKEN",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: jiraSavedOAuthApp

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="jiraSavedOAuthApp" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "Jira",
    instanceName: "Engineering Jira",
    scope: "team",
    authType: "OAUTH",
    config: {
      auth: {
        oauthConfigId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      },
    },
    baseUrl: "https://pipeshub.example.com",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "Jira",
    instanceName: "Engineering Jira",
    scope: "team",
    authType: "OAUTH",
    config: {
      auth: {
        oauthConfigId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      },
    },
    baseUrl: "https://pipeshub.example.com",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: oneDrive

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="oneDrive" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "OneDrive",
    instanceName: "Company OneDrive",
    scope: "team",
    authType: "OAUTH_ADMIN_CONSENT",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "OneDrive",
    instanceName: "Company OneDrive",
    scope: "team",
    authType: "OAUTH_ADMIN_CONSENT",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: postgresBasicAuth

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="postgresBasicAuth" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "PostgreSQL",
    instanceName: "Analytics database",
    scope: "team",
    authType: "BASIC_AUTH",
    config: {
      auth: {
        "host": "db.example.com",
        "port": 5432,
        "database": "analytics",
        "username": "reader",
        "password": "your-password",
      },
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
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "PostgreSQL",
    instanceName: "Analytics database",
    scope: "team",
    authType: "BASIC_AUTH",
    config: {
      auth: {
        "host": "db.example.com",
        "port": 5432,
        "database": "analytics",
        "username": "reader",
        "password": "your-password",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```
### Example Usage: rss

<!-- UsageSnippet language="typescript" operationID="createConnectorInstance" method="post" path="/connectors" example="rss" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.createConnectorInstance({
    connectorType: "RSS",
    instanceName: "Company blog",
    scope: "team",
    config: {
      sync: {
        "feed_urls": "https://example.com/feed.xml",
        "max_articles_per_feed": 50,
      },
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
import { connectorInstancesCreateConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-create-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesCreateConnectorInstance(pipeshub, {
    connectorType: "RSS",
    instanceName: "Company blog",
    scope: "team",
    config: {
      sync: {
        "feed_urls": "https://example.com/feed.xml",
        "max_articles_per_feed": 50,
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesCreateConnectorInstance failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CreateConnectorRequest](../../models/create-connector-request.md)                                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CreateConnectorInstanceResponse](../../models/operations/create-connector-instance-response.md)\>**

### Errors

| Error Type                   | Status Code                  | Content Type                 |
| ---------------------------- | ---------------------------- | ---------------------------- |
| errors.ErrorResponse         | 400, 401, 403, 404, 409, 424 | application/json             |
| errors.ErrorResponse         | 500, 503                     | application/json             |
| errors.PipeshubDefaultError  | 4XX, 5XX                     | \*/\*                        |

## getConnectorInstance

Retrieve a specific connector instance by ID, together with the setup
form of its connector type (`config`).

**Who can read an instance:**

- Team scope: the creator and org admins. Other members get `404`, although the lists show them the instance.
- Personal scope: the creator only. An admin gets `404`.

The ID of a knowledge base is accepted too: a knowledge base is stored
as a connector instance of type `KB`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorInstance" method="get" path="/connectors/{connectorId}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.getConnectorInstance({
    connectorId: "conn_abc123",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesGetConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-get-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesGetConnectorInstance(pipeshub, {
    connectorId: "conn_abc123",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesGetConnectorInstance failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorInstanceRequest](../../models/operations/get-connector-instance-request.md)                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetConnectorInstanceResponse](../../models/operations/get-connector-instance-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## deleteConnectorInstance

Start the deletion of a connector instance and all associated data.

**Asynchronous:**

The request is answered with `202` as soon as the instance is
marked `DELETING`; its sync is stopped and its records,
vectors and configuration are removed in the background.

**Permissions:**

- The creator can delete their own instance
- An org admin can delete any instance, including another user's personal one (which the admin cannot read)
- Anyone else gets `404`

**In use:**

Refused with `409` while an agent uses the instance as a
knowledge source. Only the sources the agent has now count, not
those that only a published version names. If the instance is a
connector shared with the whole organization, or if its state
can't be read, every agent that names it counts. Otherwise an
agent counts if its owner can use the instance, and a service
agent only if the instance is a collection that its service
account can open: the account it has now, or that of a
published version that names the collection. While a personal
instance or a collection is turned off or signed out so that its
records are hidden, it can't be told who can use it: an agent then
counts whoever its owner is, and the message says to turn the
instance on and try again. The message names only agents the
caller can open and counts the others. Also `409` when the
agents that use the instance, or who can open it, changed while
the request ran: nothing is deleted, and it can be sent again.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteConnectorInstance" method="delete" path="/connectors/{connectorId}" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.deleteConnectorInstance({
    connectorId: "<id>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesDeleteConnectorInstance } from "@pipeshub-ai/sdk/funcs/connector-instances-delete-connector-instance.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesDeleteConnectorInstance(pipeshub, {
    connectorId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesDeleteConnectorInstance failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.DeleteConnectorInstanceRequest](../../models/operations/delete-connector-instance-request.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.DeleteConnectorInstanceResponse](../../models/operations/delete-connector-instance-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getConnectorDeletionStatus

While a connector is being removed (status `DELETING`), how many of its records
are left, when the removal started and whether a step is being retried. Once the
connector is gone this answers `404`; if its status left `DELETING` and it is still
here, the removal failed and the connector was put back.

<b>Who can read it:</b> whoever may delete the connector: an org admin, or the
user who created it. Anyone else, and an ID no instance of the caller's
organization has, get <code>404</code>.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorDeletionStatus" method="get" path="/connectors/{connectorId}/deletion" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.getConnectorDeletionStatus({
    connectorId: "<id>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesGetConnectorDeletionStatus } from "@pipeshub-ai/sdk/funcs/connector-instances-get-connector-deletion-status.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesGetConnectorDeletionStatus(pipeshub, {
    connectorId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesGetConnectorDeletionStatus failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorDeletionStatusRequest](../../models/operations/get-connector-deletion-status-request.md)                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ConnectorDeletionStatus](../../models/connector-deletion-status.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getConnectorStats

Retrieve record counts of a connector instance, in total and per record
type, broken down by indexing status. The ID of a knowledge base is
accepted too (a knowledge base is stored as a connector instance of type
`KB`); its stats report `origin: COLLECTION`.

**Who can read them:** the creator of the instance and, for a team
instance, org admins. Stats use the same read gate as
`GET /connectors/{connectorId}`: anyone else, including an
admin reading another user's personal instance, gets `404`
("This connector was removed, or you no longer have access. ..."), so
the instance's existence is not confirmed.

An OAuth token holding `kb:read` instead of `connector:read` passes the scope check too.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorStats" method="get" path="/connectors/{connectorId}/stats" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.getConnectorStats({
    connectorId: "<id>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesGetConnectorStats } from "@pipeshub-ai/sdk/funcs/connector-instances-get-connector-stats.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesGetConnectorStats(pipeshub, {
    connectorId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesGetConnectorStats failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorStatsRequest](../../models/operations/get-connector-stats-request.md)                                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ConnectorStats](../../models/connector-stats.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## resyncConnector

Trigger a resync of records from a connector instance.

**Overview:**

Fetches content from the external source and updates local records. Use when you suspect data is out of sync.

Only a connector in the caller's list of active connectors
(`GET /connectors/active`, knowledge bases included) can be resynced.
Any other ID, including one that does not exist, is refused with `400`.
The reply only acknowledges that the resync event was published.

Fields of the body other than `connectorName` and `fullSync` are dropped without an error.

**Warning:** This can be resource-intensive for large connectors.

The scope check also accepts `kb:write` in place of `connector:write`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="resyncConnector" method="post" path="/connectors/{connectorId}/resync" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.resyncConnector({
    connectorId: "<id>",
    body: {
      connectorName: "GOOGLE_DRIVE",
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
import { connectorInstancesResyncConnector } from "@pipeshub-ai/sdk/funcs/connector-instances-resync-connector.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesResyncConnector(pipeshub, {
    connectorId: "<id>",
    body: {
      connectorName: "GOOGLE_DRIVE",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesResyncConnector failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ResyncConnectorRequest](../../models/operations/resync-connector-request.md)                                                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ResyncConnectorResponse](../../models/operations/resync-connector-response.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| errors.LocalFsDesktopRefusalError | 409                               | application/json                  |
| errors.ErrorResponse              | 409                               | application/json                  |
| errors.ErrorResponse              | 400, 401, 403, 424                | application/json                  |
| errors.ErrorResponse              | 500, 503                          | application/json                  |
| errors.PipeshubDefaultError       | 4XX, 5XX                          | \*/\*                             |

## stopConnectorSync

Ask the in-flight sync for a connector instance to stop.

**Overview:**

Returns as soon as the request is recorded; the sync halts at its next
interruptible point, which for a connector inside a long provider call
is when that call returns. `stopped` reports whether a sync was actually
running, and `false` is a normal answer rather than a failure.

Deliberately not refused while the connector is busy or locked: this is
the endpoint that has to work precisely then, including against a lock a
crashed process left behind. When nothing is running it also repairs a
stale SYNCING or FULL_SYNCING status, unless the service cannot tell a
live sync on another worker from a stale one, in which case it changes
nothing and says so.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="stopConnectorSync" method="post" path="/connectors/{connectorId}/sync/stop" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorInstances.stopConnectorSync({
    connectorId: "<id>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorInstancesStopConnectorSync } from "@pipeshub-ai/sdk/funcs/connector-instances-stop-connector-sync.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorInstancesStopConnectorSync(pipeshub, {
    connectorId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorInstancesStopConnectorSync failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.StopConnectorSyncRequest](../../models/operations/stop-connector-sync-request.md)                                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.StopConnectorSyncResponse](../../models/operations/stop-connector-sync-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |