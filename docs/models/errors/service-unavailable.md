# ServiceUnavailable

The provider reported `temporarily_unavailable`, or PipesHub's own storage did not respond; try again. The connector
service being unreachable is answered with the standard error body instead.



## Supported Types

### `errors.ConnectorOAuthCallbackFailureError`

```typescript
const value: errors.ConnectorOAuthCallbackFailureError = {
  success: false,
  redirectUrl:
    "https://pipeshub.mycompany.com/connectors/oauth/callback?oauth_error=access_denied",
  error: "access_denied",
  message: "<value>",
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

