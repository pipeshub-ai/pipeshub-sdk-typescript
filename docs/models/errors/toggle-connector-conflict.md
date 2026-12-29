# ToggleConnectorConflict

A Local FS desktop refusal, the connector is locked, or it is being deleted. Also, with nothing turned on, the connection to the source has expired or been revoked (reconnect it from Connector Settings), or the server may not reach the source's address (a self-hosted URL that does not resolve or is not allowed); the message says which.


## Supported Types

### `errors.LocalFsDesktopRefusalError`

```typescript
const value: errors.LocalFsDesktopRefusalError = {
  success: false,
  code: "DESKTOP_OWNED_BY_OTHER_DEVICE",
  message:
    "No desktop is connected for connector conn_abc123. Open the Pipeshub desktop app on the machine that owns this folder.",
  details: {
    code: "DESKTOP_OWNED_BY_OTHER_DEVICE",
    connectorId: "<id>",
    retryable: true,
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

