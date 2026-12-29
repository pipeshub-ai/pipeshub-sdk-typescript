# ToggleConnectorTooManyRequests

The source rate-limited the connection test; nothing was turned on. Try again after `Retry-After` seconds when it is sent.


## Supported Types

### `errors.RateLimitErrorResponse`

```typescript
const value: errors.RateLimitErrorResponse = {
  error: {
    code: "HTTP_TOO_MANY_REQUESTS",
    message: "Too many requests. Please try again later.",
    retryAfter: 42,
  },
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

