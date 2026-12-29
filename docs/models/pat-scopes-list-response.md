# PatScopesListResponse

Response body for `GET /personal-access-tokens/scopes` (`listScopes`).
Unlike `GET /oauth-clients/scopes`, this is a **flat array**, not
grouped by category, and leaves out `offline_access` (a PAT gets no
refresh token) and any stock `MCP_SCOPES` scope the instance's
`MCP_SCOPES` leaves out. Like it, it depends on the caller's role.


## Example Usage

```typescript
import { PatScopesListResponse } from "@pipeshub-ai/sdk/models";

let value: PatScopesListResponse = {
  scopes: [
    {
      name: "openid",
      description: "OpenID Connect authentication",
      category: "Identity",
      requiresUserConsent: false,
    },
  ],
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `scopes`                                                  | [models.OAuthScopeInfo](../models/o-auth-scope-info.md)[] | :heavy_check_mark:                                        | N/A                                                       |