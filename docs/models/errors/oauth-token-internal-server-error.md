# OauthTokenInternalServerError

PipesHub could not complete the request (for example, its store did not answer, or a stored
client secret no longer decrypts): the flat OAuth body `{ "error": "server_error",
"error_description": "The authorization server could not complete the request" }`. The
description is always that text; the cause is in PipesHub's log. Retry later.

The standard error envelope (`INTERNAL_ERROR`) instead when the failure happens before the
endpoint (see Body parsers in the introduction).



## Supported Types

### `errors.OAuthErrorResponse`

```typescript
const value: errors.OAuthErrorResponse = {
  error: "authorization_pending",
};
```

### `errors.ErrorResponse`

```typescript
const value: errors.ErrorResponse = {
  error: {
    code: "HTTP_FORBIDDEN",
    message:
      "You need admin access to do this. Ask an admin in your organisation.",
    reasonCode: "mcp_manifest_stale",
    fieldErrors: [
      {
        field: "name",
        message: "Name must be at most 100 characters.",
        code: "TOO_BIG",
      },
    ],
  },
};
```

