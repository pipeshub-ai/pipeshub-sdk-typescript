# ConnectorFilters

## Overview

Dynamic filter options for selecting which data to sync

### Available Operations

* [getConnectorFilters](#getconnectorfilters) - Get filter options
* [~~saveConnectorFilters~~](#saveconnectorfilters) - Save filter selections (deprecated) :warning: **Deprecated**
* [getFilterFieldOptions](#getfilterfieldoptions) - Get dynamic filter options

## getConnectorFilters

Get available filter options for a connector.

**Overview:**

Returns filter fields that can be used to limit what data is synced.
For example, a Google Drive connector might offer filters for
specific folders or file types.

**Dynamic Filters:**

Some filter fields have `dynamic: true` (i.e.
`optionSourceType: dynamic`), meaning their options are
loaded separately via the filter options endpoint.
For such fields, call
`GET /connectors/{connectorId}/filters/{filterKey}/options`.
When scoping options to a specific parent (e.g. GitLab projects within
a selected group), pass the parent paths via the
`contextGroupPath` query parameter on that endpoint.

**Which connectors answer:**

An `OAUTH` connector answers once it has completed sign-in. A connector with
any other auth type (`API_TOKEN`, `BEARER_TOKEN`,
`OAUTH_ADMIN_CONSENT`, `BASIC_AUTH`, `ACCESS_KEY`,
`KEY_PAIR`, `IAM_ROLE`, `ACCOUNT_KEY`, `CONNECTION_STRING`, `ENTRA_ID`, `CUSTOM`) answers once its settings,
including the auth section, are saved. A `NONE` connector (for example RSS)
needs saved settings but no auth section. Otherwise the request is refused with
`400`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getConnectorFilters" method="get" path="/connectors/{connectorId}/filters" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorFilters.getConnectorFilters({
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
import { connectorFiltersGetConnectorFilters } from "@pipeshub-ai/sdk/funcs/connector-filters-get-connector-filters.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorFiltersGetConnectorFilters(pipeshub, {
    connectorId: "<id>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorFiltersGetConnectorFilters failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetConnectorFiltersRequest](../../models/operations/get-connector-filters-request.md)                                                                              | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetConnectorFiltersResponse](../../models/operations/get-connector-filters-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404          | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## ~~saveConnectorFilters~~

**Deprecated.** Save filters with
`PUT /connectors/{connectorId}/config/filters-sync` instead, which is what the
PipesHub app uses. That route takes `{sync?, filters?: {sync, indexing}}`. It ignores the
flat `filters` map this one takes: the call still returns 200, but nothing is saved.
It also refuses while the connector is active, so disable it first.
This endpoint will be removed in a future release.

What this endpoint saves goes to `filters.values`, which sync does not read:
sync reads `filters.sync` and `filters.indexing`.

Save the user's filter selections for a connector.

**Request:**

`filters` must hold at least one entry: `{"filters": {}}` is
refused with `400`. The server stores whatever it is given under the
connector's saved filter values without checking it against the filter schema.
Use `PUT /connectors/{connectorId}/config/filters-sync` to save typed
sync and indexing filters.


> :warning: **DEPRECATED**: Use PUT /connectors/{connectorId}/config/filters-sync instead, with a body of {sync?, filters?: {sync, indexing}} (the flat filters map this route takes is ignored there: the call returns 200 and saves none of it), and only while the connector is disabled. This endpoint will be removed in a future release..

### Example Usage

<!-- UsageSnippet language="typescript" operationID="saveConnectorFilters" method="post" path="/connectors/{connectorId}/filters" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorFilters.saveConnectorFilters({
    connectorId: "<id>",
    body: {
      filters: {
        "folders": [
          {
            "id": "folder_123",
            "name": "Documents",
          },
          {
            "id": "folder_456",
            "name": "Reports",
          },
        ],
        "fileTypes": [
          "pdf",
          "docx",
        ],
        "modifiedAfter": "2024-01-01",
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
import { connectorFiltersSaveConnectorFilters } from "@pipeshub-ai/sdk/funcs/connector-filters-save-connector-filters.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorFiltersSaveConnectorFilters(pipeshub, {
    connectorId: "<id>",
    body: {
      filters: {
        "folders": [
          {
            "id": "folder_123",
            "name": "Documents",
          },
          {
            "id": "folder_456",
            "name": "Reports",
          },
        ],
        "fileTypes": [
          "pdf",
          "docx",
        ],
        "modifiedAfter": "2024-01-01",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorFiltersSaveConnectorFilters failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.SaveConnectorFiltersRequest](../../models/operations/save-connector-filters-request.md)                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.SaveConnectorFiltersResponse](../../models/operations/save-connector-filters-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400, 401, 403, 404, 409     | application/json            |
| errors.ErrorResponse        | 500, 503                    | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## getFilterFieldOptions

Get options for a dynamic filter field with pagination.

**Overview:**

For filters with `optionSourceType: dynamic`, options are loaded
from the connected service. This supports pagination and search. The
connector is started on demand with its saved credentials, so the
connected service must be reachable.

**Scoped options (GitLab):**

When fetching options for the `project_ids` filter key, pass
one or more `contextGroupPath` query parameters to restrict
the returned repositories to those that belong to the specified GitLab
group namespace paths (e.g. `myorg/team`). This is used to
populate the project filter after the user has selected groups. Other
connectors accept and ignore both group path parameters.

**Examples:**

- Google Drive folders list
- Slack channels list
- Confluence spaces list
- GitLab groups list (`filterKey=group_ids`)
- GitLab projects scoped to groups (`filterKey=project_ids&contextGroupPath=myorg/team`)

**Labels of saved values:**

Pass the values a filter has saved as repeated `ids` parameters to get their labels instead of a
page of options, so a form can show them again (a renamed folder shows its new name). The answer holds one
option per value that still names something, with that value as its `id`, and `missing`
lists the values that name nothing any more. A connector that cannot look a filter's values up answers no
options and no `missing`.

Query parameters other than the seven below are dropped without an error.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getFilterFieldOptions" method="get" path="/connectors/{connectorId}/filters/{filterKey}/options" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const result = await pipeshub.connectorFilters.getFilterFieldOptions({
    connectorId: "<id>",
    filterKey: "buckets",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { connectorFiltersGetFilterFieldOptions } from "@pipeshub-ai/sdk/funcs/connector-filters-get-filter-field-options.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore({
  security: {
    bearerAuth: "<YOUR_BEARER_TOKEN_HERE>",
  },
});

async function run() {
  const res = await connectorFiltersGetFilterFieldOptions(pipeshub, {
    connectorId: "<id>",
    filterKey: "buckets",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectorFiltersGetFilterFieldOptions failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetFilterFieldOptionsRequest](../../models/operations/get-filter-field-options-request.md)                                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.GetFilterFieldOptionsResponse](../../models/operations/get-filter-field-options-response.md)\>**

### Errors

| Error Type                    | Status Code                   | Content Type                  |
| ----------------------------- | ----------------------------- | ----------------------------- |
| errors.ErrorResponse          | 400, 401, 403, 404, 409       | application/json              |
| errors.RateLimitErrorResponse | 429                           | application/json              |
| errors.ErrorResponse          | 429                           | application/json              |
| errors.ErrorResponse          | 500, 502, 503, 504            | application/json              |
| errors.PipeshubDefaultError   | 4XX, 5XX                      | \*/\*                         |