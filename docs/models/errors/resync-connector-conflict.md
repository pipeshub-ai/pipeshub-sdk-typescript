# ResyncConnectorConflict

Conflict. Possible reasons:

- A sync is already running, or the connector is locked
- `DESKTOP_OFFLINE` - Local FS: the owner device's desktop app is not connected
- `DESKTOP_UNCLAIMED` - Local FS: no device owns the connector yet

Local FS refusals carry `details.code` and use the
LocalFsDesktopRefusal body; the others use the standard error body.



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

