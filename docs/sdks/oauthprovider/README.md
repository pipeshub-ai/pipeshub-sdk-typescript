# OAuthProvider

## Overview

PipesHub OAuth 2.0 Authorization Server implementing RFC 6749, RFC 7636 (PKCE), and OpenID Connect.

**Supported Grant Types:**
- `authorization_code` - Standard OAuth flow with PKCE support
- `client_credentials` - Machine-to-machine authentication
- `refresh_token` - Token refresh for long-lived access
- `urn:ietf:params:oauth:grant-type:device_code` - Device authorization grant (RFC 8628) for devices and CLIs without a browser; started with `POST /oauth2/device_authorization`

**Dynamic Client Registration (RFC 7591):** `POST /oauth2/register`, only when the instance enables it.

**Security Features:**
- PKCE (Proof Key for Code Exchange) for public clients
- State parameter for CSRF protection
- Configurable token lifetimes
- Token revocation and introspection

**OpenID Connect:**
- ID tokens with standard claims
- UserInfo endpoint for profile data
- Discovery endpoint for automatic configuration

**Machine tokens (`client_credentials`) — gateway and downstream identity:**
Access tokens may encode **`userId === client_id`**. The **Node.js API gateway** resolves the effective user to the application's **token identity**: the service account it is pointed at (**`tokenIdentityUserId`**), or its creator for an application registered before a service account was required and never bound. It loads the application by **`client_id`** on every such token and takes the identity from that record.

The JWT's **`createdBy`** claim is a cross-check rather than a source: despite its name it carries the identity, not who registered the application, and a token whose claim disagrees with the record is refused with **401** ("This token was issued for an identity the application no longer acts as"), and so is a token whose app was deleted ("OAuth app not found or revoked"). Pointing an application at a different service account also revokes the tokens it has already issued, so a stale claim should not arrive in the first place.

**Python services:** Validate `Authorization: Bearer` as today and use the JWT payload’s **`userId`** as-is for scopes and user-scoped logic. Where a machine token carries **`userId === client_id`** and a **`createdBy`** claim, Python copies that claim onto **`userId`** first, so both halves of the product agree on the identity.

**Operational note:** Prefer tokens whose JWT already carries the identity as **`userId`**; use **`POST /oauth-clients/{appId}/revoke-all-tokens`** and obtain new tokens from **`POST /oauth2/token`** when rotating integrations.


### Available Operations

* [oauthToken](#oauthtoken) - Exchange authorization code for tokens
* [oauthRevoke](#oauthrevoke) - Revoke an access or refresh token
* [oauthIntrospect](#oauthintrospect) - Introspect a token

## oauthToken

OAuth 2.0 Token Endpoint (RFC 6749 Section 4.1.3).

Exchanges an authorization code, client credentials, refresh token, device code or
service token for access tokens.
Successful responses carry `Cache-Control: no-store` and `Pragma: no-cache`.

**Grant Types:**
- `authorization_code`: Exchange auth code for tokens (user-based)
- `client_credentials`: Get tokens for machine-to-machine auth
- `urn:ietf:params:oauth:grant-type:device_code`: Poll for the tokens of a device authorization
  (RFC 8628); answered `400` with `authorization_pending` until the user approves
- `urn:workos:agent-auth:grant-type:claim`: Poll for the token of an agent registration
  (`POST /agent/identity`). **Sends `claim_token`, no `client_id`.** Answered `400` with
  `authorization_pending` until the person approves, `slow_down` when polled sooner than
  `interval`, `expired_token` when the registration is unknown, expired or past its 24 hour
  window, `access_denied` when the person denied it or it was revoked, and `invalid_grant`
  once the `claim_token` has been used. On approval: an access token (never a refresh
  token) plus `identity_assertion` and `assertion_expires`.
- `urn:ietf:params:oauth:grant-type:jwt-bearer`: Exchange an `identity_assertion` for a fresh
  access token (RFC 7523). **Sends `assertion`, no `client_id`.** No refresh token. Anything
  wrong with the assertion, or with the registration or person behind it, is `400 invalid_grant`.
- `refresh_token`: Get new access token using refresh token. The refresh token must have been issued to the presenting `client_id`; one issued to another client is rejected with `400 invalid_grant` and is left untouched (not rotated, not revoked).
- `urn:ietf:params:oauth:grant-type:token-exchange`: Service-account
  delegation (RFC 8693). A service account exchanges its own token for
  a five-minute token that acts as one named person from its
  allow-list. **Enterprise edition.** The Community build answers this
  grant with `unsupported_grant_type` and leaves it out of discovery,
  so check `grant_types_supported` rather than assuming it is there. **This grant sends no `client_id` or `client_secret`** —
  the `subject_token` is the authentication, since it already carries
  a verified identity and the scopes that bound it. Refusals about the
  person asked for all return `400 invalid_target` with one wording;
  the cause is recorded in the delegation log, which only an
  administrator can read.

For **`client_credentials`**, access tokens represent the **service account the app is pointed at** (`tokenIdentityUserId`), or the **OAuth app creator** for an app registered before that was required and never bound. The JWT may encode **`userId === client_id`**; the **Node API gateway** loads the application record on every request and resolves the identity from it, treating the **`createdBy`** claim as a cross-check and refusing a token whose claim no longer matches it — see **OAuth Provider** tag.

**Client Authentication:**
Can be provided via:
- HTTP Basic auth: `Authorization: Basic base64(client_id:client_secret)`
- Request body: `client_id` and `client_secret` parameters
- `private_key_jwt` (RFC 7523 Section 2.2), for a client whose `client_id` is a metadata
  document URL declaring it: `client_assertion_type` and a signed `client_assertion`

**PKCE Verification:**
If authorization used PKCE, the `code_verifier` must be provided and will be
verified against the stored code challenge.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="oauthToken" method="post" path="/oauth2/token" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub();

async function run() {
  const result = await pipeshub.oAuthProvider.oauthToken({
    grantType: "client_credentials",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { oAuthProviderOauthToken } from "@pipeshub-ai/sdk/funcs/o-auth-provider-oauth-token.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore();

async function run() {
  const res = await oAuthProviderOauthToken(pipeshub, {
    grantType: "client_credentials",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("oAuthProviderOauthToken failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.OAuthTokenRequest](../../models/o-auth-token-request.md)                                                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.OAuthTokenResponse](../../models/o-auth-token-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.ErrorResponse        | 400                         | application/json            |
| errors.OAuthErrorResponse   | 400                         | application/json            |
| errors.OAuthErrorResponse   | 401, 429                    | application/json            |
| errors.OAuthErrorResponse   | 500                         | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.OAuthErrorResponse   | 503                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## oauthRevoke

OAuth 2.0 Token Revocation Endpoint (RFC 7009).

Revokes an access token or refresh token, preventing further use.
Revoking a refresh token also invalidates associated access tokens.

**Use Cases:**
- User logs out of third-party app
- User revokes app access from account settings
- Security incident response

An agent identity assertion, or an access token issued by the agent grants, needs no
`client_id`: revoking it also revokes the agent registration behind it, so the agent can
no longer get new access tokens.

**Client Authentication:** `Authorization: Basic base64(client_id:client_secret)`
(client_secret_basic), or `client_id` and `client_secret` in the body (client_secret_post).
Credentials in both the header and the body must match, or the request is refused
with `400 invalid_request`. An agent credential is revoked before any client
authentication, so this check does not apply to it.

**Note:** Returns 200 OK even if token was already revoked or invalid
(per RFC 7009, to prevent token enumeration).


### Example Usage

<!-- UsageSnippet language="typescript" operationID="oauthRevoke" method="post" path="/oauth2/revoke" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub();

async function run() {
  await pipeshub.oAuthProvider.oauthRevoke({
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { oAuthProviderOauthRevoke } from "@pipeshub-ai/sdk/funcs/o-auth-provider-oauth-revoke.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore();

async function run() {
  const res = await oAuthProviderOauthRevoke(pipeshub, {
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("oAuthProviderOauthRevoke failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.OAuthRevokeRequest](../../models/o-auth-revoke-request.md)                                                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.OAuthErrorResponse   | 400                         | application/json            |
| errors.ErrorResponse        | 400                         | application/json            |
| errors.OAuthErrorResponse   | 401, 429                    | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.OAuthErrorResponse   | 503                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |

## oauthIntrospect

OAuth 2.0 Token Introspection Endpoint (RFC 7662).

Check if a token is active and retrieve its metadata.

**Use Cases:**
- Resource servers validating tokens
- Debugging token issues
- Checking token scopes before processing requests

**Response:**
- Active token: Returns `active: true` with token metadata
- Invalid/expired/revoked token: Returns only `active: false`
- PipesHub could not read the token: `503 temporarily_unavailable`; keep the token and retry

**Client Authentication:** `Authorization: Basic base64(client_id:client_secret)`
(client_secret_basic), or `client_id` and `client_secret` in the body (client_secret_post).
Credentials in both the header and the body must match, or the request is refused
with `400 invalid_request`.


### Example Usage: active

<!-- UsageSnippet language="typescript" operationID="oauthIntrospect" method="post" path="/oauth2/introspect" example="active" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub();

async function run() {
  const result = await pipeshub.oAuthProvider.oauthIntrospect({
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { oAuthProviderOauthIntrospect } from "@pipeshub-ai/sdk/funcs/o-auth-provider-oauth-introspect.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore();

async function run() {
  const res = await oAuthProviderOauthIntrospect(pipeshub, {
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("oAuthProviderOauthIntrospect failed:", res.error);
  }
}

run();
```
### Example Usage: inactive

<!-- UsageSnippet language="typescript" operationID="oauthIntrospect" method="post" path="/oauth2/introspect" example="inactive" -->
```typescript
import { Pipeshub } from "@pipeshub-ai/sdk";

const pipeshub = new Pipeshub();

async function run() {
  const result = await pipeshub.oAuthProvider.oauthIntrospect({
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { PipeshubCore } from "@pipeshub-ai/sdk/core.js";
import { oAuthProviderOauthIntrospect } from "@pipeshub-ai/sdk/funcs/o-auth-provider-oauth-introspect.js";

// Use `PipeshubCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const pipeshub = new PipeshubCore();

async function run() {
  const res = await oAuthProviderOauthIntrospect(pipeshub, {
    token: "<token>",
    clientId: "<your client ID>",
    clientSecret: "<your client secret>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("oAuthProviderOauthIntrospect failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.OAuthIntrospectRequest](../../models/o-auth-introspect-request.md)                                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.OAuthIntrospectResponse](../../models/o-auth-introspect-response.md)\>**

### Errors

| Error Type                  | Status Code                 | Content Type                |
| --------------------------- | --------------------------- | --------------------------- |
| errors.OAuthErrorResponse   | 400                         | application/json            |
| errors.ErrorResponse        | 400                         | application/json            |
| errors.OAuthErrorResponse   | 401, 429                    | application/json            |
| errors.ErrorResponse        | 500                         | application/json            |
| errors.OAuthErrorResponse   | 503                         | application/json            |
| errors.PipeshubDefaultError | 4XX, 5XX                    | \*/\*                       |