# ConnectorControl

## Overview

Enable/disable connectors for sync or agent functionality

### Available Operations

* [toggleConnector](#toggleconnector) - Toggle connector sync or agent

## toggleConnector

Turn a connector's sync or agent use on or off. Send `enabled` with the state you
want: a call for the state the connector is already in changes nothing and answers
`changed: false`, so a request can be sent again safely after a dropped connection
or a timeout. Without `enabled` the call flips the current state (on when off, off
when on); sent twice, that turns the connector back, so read `isActive` /
`isAgentActive` first. Turning sync on starts the first sync.

**Toggle Types:**

- `sync` - data synchronization
- `agent` - use by AI agents

**Before Sync Can Be Turned On:**

- The connector is configured (`isConfigured: true`)
- OAuth connectors: sign-in has completed
- The connection test against the source passes
- For agent: the connector supports agents (`supportsAgent: true`)
- Local FS: must be enabled from the owner device via the desktop app, which sends `deviceId` and `deviceName`. The first enable claims that device as owner.

**Permissions:**

- Team scope: Requires admin
- Personal scope: Only creator can toggle


### Example Usage

<!-- UsageSnippet language="typescript" operationID="toggleConnector" method="post" path="/connectors/{connectorId}/toggle" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorControl.toggleConnector({
    connectorId: "<id>",
    body: {
      type: "sync",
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
import { connectorControlToggleConnector } from "@pipeshub-ai/sdk/funcs/connector-control-toggle-connector.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorControlToggleConnector(pipeshub, {
    connectorId: "<id>",
    body: {
      type: "sync",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorControlToggleConnector failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ToggleConnectorRequest](../../models/operations/toggle-connector-request.md)                                                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ToggleConnectorResponse](../../models/operations/toggle-connector-response.md)\>**

### Errors

| Error Type                        | Status Code                       | Content Type                      |
| --------------------------------- | --------------------------------- | --------------------------------- |
| errors.LocalFsDesktopRefusalError | 409                               | application/json                  |
| errors.ErrorResponse              | 409                               | application/json                  |
| errors.ErrorResponse              | 400, 401, 403, 404, 424           | application/json                  |
| errors.RateLimitErrorResponse     | 429                               | application/json                  |
| errors.ErrorResponse              | 429                               | application/json                  |
| errors.ErrorResponse              | 500, 502, 503, 504                | application/json                  |
| errors.PipeshubDefaultError       | 4XX, 5XX                          | \*/\*                             |