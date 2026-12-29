# OAuthUserInfoResponse

OpenID Connect UserInfo Response.
Contains claims about the authenticated user.


## Example Usage

```typescript
import { OAuthUserInfoResponse } from "@pipeshub-ai/sdk/models";

let value: OAuthUserInfoResponse = {
  sub: "<value>",
  userId: "<id>",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `sub`                                                         | *string*                                                      | :heavy_check_mark:                                            | Subject identifier (OpenID Connect Core 5.3.2), the user's ID |
| `userId`                                                      | *string*                                                      | :heavy_check_mark:                                            | User ID, the same value as `sub`                              |
| `name`                                                        | *string*                                                      | :heavy_minus_sign:                                            | Full name                                                     |
| `givenName`                                                   | *string*                                                      | :heavy_minus_sign:                                            | First name                                                    |
| `familyName`                                                  | *string*                                                      | :heavy_minus_sign:                                            | Last name                                                     |
| `email`                                                       | *string*                                                      | :heavy_minus_sign:                                            | Email address                                                 |
| `emailVerified`                                               | *boolean*                                                     | :heavy_minus_sign:                                            | Whether email has been verified                               |
| `updatedAt`                                                   | *number*                                                      | :heavy_minus_sign:                                            | Last profile update timestamp (Unix epoch)                    |