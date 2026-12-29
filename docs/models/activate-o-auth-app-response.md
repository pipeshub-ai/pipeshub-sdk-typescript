# ActivateOAuthAppResponse

Response body for `POST /oauth-clients/{appId}/activate`
(`oauth.app.controller.ts` `activateApp`). Re-activated app (never includes
`clientSecret`) is nested under `app`.


## Example Usage

```typescript
import { ActivateOAuthAppResponse } from "@pipeshub-ai/sdk/models";

let value: ActivateOAuthAppResponse = {
  message: "OAuth app activated successfully",
  app: {
    id: "<id>",
    slug: "<value>",
    clientId: "<id>",
    name: "<value>",
    redirectUris: [
      "https://strong-teammate.info",
      "https://faraway-habit.com/",
      "https://actual-outlaw.name",
    ],
    allowedGrantTypes: [
      "<value 1>",
      "<value 2>",
    ],
    allowedScopes: [],
    status: "active",
    isConfidential: true,
    accessTokenLifetime: 859232,
    refreshTokenLifetime: 853157,
    tokenIdentityUserId: "65f0c0ffee00000000000000",
    createdBy: "65f0c0ffee00000000000001",
    createdAt: new Date("2024-03-04T07:16:01.195Z"),
    updatedAt: new Date("2024-05-13T03:54:57.780Z"),
  },
};
```

## Fields

| Field                                                                                                                                                                                             | Type                                                                                                                                                                                              | Required                                                                                                                                                                                          | Description                                                                                                                                                                                       | Example                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `message`                                                                                                                                                                                         | *string*                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                | N/A                                                                                                                                                                                               | OAuth app activated successfully                                                                                                                                                                  |
| `app`                                                                                                                                                                                             | [models.OAuthAppResponse](../models/o-auth-app-response.md)                                                                                                                                       | :heavy_check_mark:                                                                                                                                                                                | OAuth app details (without secret). Fields under `required:` always appear<br/>in `toAppResponse` (`oauth.app.service.ts`); optional URL/description fields<br/>are only present when set by the caller.<br/> |                                                                                                                                                                                                   |