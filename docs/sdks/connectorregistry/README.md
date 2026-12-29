# ConnectorRegistry

## Overview

Browse available connector types and their configuration schemas

### Available Operations

* [getConnectorRegistry](#getconnectorregistry) - List available connector types
* [getConnectorSchema](#getconnectorschema) - Get connector configuration schema
* [testConnectorConnection](#testconnectorconnection) - Test connector credentials before saving
* [getConnectorEgressIps](#getconnectoregressips) - Get the IP addresses connectors connect from

## getConnectorRegistry

Get all available connector types from the registry.

**Overview:**

The registry contains all connector types that can be configured as instances.
Each type has specific authentication requirements, supported scopes, and capabilities.

Each entry's `appGroup` (for example Google Workspace or Microsoft 365) and
`appCategories` say what kind of system it connects to.

**Filtering:**

Use `scope` to filter by team or personal connectors.
Use `search` to match words against the name, type, app group, description,
auth types and categories. The list is paged with `page` and `limit`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorRegistry" method="get" path="/connectors/registry" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorRegistry.getConnectorRegistry({});

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorRegistryGetConnectorRegistry } from "@pipeshub-ai/sdk/funcs/connector-registry-get-connector-registry.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorRegistryGetConnectorRegistry(pipeshub, {});
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorRegistryGetConnectorRegistry failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorRegistryRequest](../../models/operations/get-connector-registry-request.md)                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetConnectorRegistryResponse](../../models/operations/get-connector-registry-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getConnectorSchema

The configuration form for one connector type.

**Sections:**

- **auth:** `supportedAuthTypes`, and per auth type in `schemas` the fields to send in `config.auth` (by `name`) plus, for OAuth, the `redirectUri` path
- **sync:** `supportedStrategies`, `scheduledConfig` defaults, and the connector's own settings in `customFields` (sent in `config.sync` by `name`)
- **filters:** the `sync` and `indexing` filter fields; a field with `optionSourceType: dynamic` gets its values from `GET /connectors/{connectorId}/filters/{filterKey}/options`


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorSchema" method="get" path="/connectors/registry/{connectorType}/schema" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorRegistry.getConnectorSchema({
    connectorType: "Jira",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorRegistryGetConnectorSchema } from "@pipeshub-ai/sdk/funcs/connector-registry-get-connector-schema.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorRegistryGetConnectorSchema(pipeshub, {
    connectorType: "Jira",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorRegistryGetConnectorSchema failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorSchemaRequest](../../models/operations/get-connector-schema-request.md)                                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetConnectorSchemaResponse](../../models/operations/get-connector-schema-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## testConnectorConnection

Try the auth settings from a connector's setup form without creating or
changing an instance.

**Overview:**

Only connector types whose schema has `supportsConnectionCheck: true`
can be tested. A failed check is not an error: the response is
`200` with `success: false` and a `message`
to show the user (for example a wrong password, an unknown database, or a
timeout because a firewall blocks PipesHub's IP address).

**Editing an instance:**

Pass `connectorId` to lay the settings over the instance's saved
ones, as `PUT /connectors/{connectorId}/config/auth` does. The
caller must be allowed to update that instance.

**Addresses:**

A check runs under the rules of the connector it is for. A personal
connector (any check by a non-admin, or with the `connectorId` of
a personal instance) can only reach servers on public addresses; any other
host gets `200` with `success: false` and one message
for every refused host. A team connector follows the deployment's
address policy.

**Access tokens:**

An OAuth access token or a personal access token can only test saved
settings: send `connectorId` with an empty `auth`. Any auth value from
a token is refused with `403`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="testConnectorConnection" method="post" path="/connectors/registry/{connectorType}/test-connection" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorRegistry.testConnectorConnection({
    connectorType: "PostgreSQL",
    body: {
      auth: {
        "host": "db.example.com",
        "port": "5432",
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
import { connectorRegistryTestConnectorConnection } from "@pipeshub-ai/sdk/funcs/connector-registry-test-connector-connection.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorRegistryTestConnectorConnection(pipeshub, {
    connectorType: "PostgreSQL",
    body: {
      auth: {
        "host": "db.example.com",
        "port": "5432",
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
    console.log("connectorRegistryTestConnectorConnection failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.TestConnectorConnectionRequest](../../models/operations/test-connector-connection-request.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.TestConnectorConnectionResponse](../../models/operations/test-connector-connection-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getConnectorEgressIps

Public IP addresses PipesHub's connectors use to reach external systems, for
users to allow in a database's or API's firewall.

Set by the deployment through `CONNECTOR_EGRESS_IPS`; otherwise
looked up by the connector service and cached. The list is empty when the
address cannot be determined, or when the deployment sets
`CONNECTOR_EGRESS_IPS=none`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorEgressIps" method="get" path="/connectors/network/egress-ips" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorRegistry.getConnectorEgressIps();

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorRegistryGetConnectorEgressIps } from "@pipeshub-ai/sdk/funcs/connector-registry-get-connector-egress-ips.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorRegistryGetConnectorEgressIps(pipeshub);
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorRegistryGetConnectorEgressIps failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetConnectorEgressIpsResponse](../../models/operations/get-connector-egress-ips-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403               | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |