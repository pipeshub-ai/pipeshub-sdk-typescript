# OAuthIntrospectRequest

OAuth 2.0 Token Introspection Request (RFC 7662).
Check if a token is active and get its metadata.


## Example Usage

```typescript
import { OAuthIntrospectRequest } from "@pipeshub-ai/sdk/models";

let value: OAuthIntrospectRequest = {
  token: "<token>",
  clientId: "<your client ID>",
  clientSecret: "<your client secret>",
};
```

## Fields

| Field                                                                                                                                                                               | Type                                                                                                                                                                                | Required                                                                                                                                                                            | Description                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `token`                                                                                                                                                                             | *string*                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | The token to introspect                                                                                                                                                             |
| `tokenTypeHint`                                                                                                                                                                     | [models.OAuthIntrospectRequestTokenTypeHint](../models/o-auth-introspect-request-token-type-hint.md)                                                                                | :heavy_minus_sign:                                                                                                                                                                  | Hint about token type                                                                                                                                                               |
| `clientId`                                                                                                                                                                          | *string*                                                                                                                                                                            | :heavy_minus_sign:                                                                                                                                                                  | Client ID. Required here or in the `Authorization: Basic` header (missing in both - `401 invalid_client`).<br/>                                                                     |
| `clientSecret`                                                                                                                                                                      | *string*                                                                                                                                                                            | :heavy_minus_sign:                                                                                                                                                                  | Client secret, here or in the `Authorization: Basic` header. Required for a confidential client<br/>(missing or wrong - `401 invalid_client`); a public client sends only `client_id`.<br/> |