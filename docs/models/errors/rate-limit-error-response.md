# RateLimitErrorResponse

The body every limiter in `rate-limit.middleware.ts` sends (the app-wide one and a route's own). It is not the `ErrorResponse` envelope: it carries `retryAfter` and no `requestId`.

## Example Usage

```typescript
import { RateLimitErrorResponse } from "@pipeshub-ai/sdk/models/errors";

// No examples available for this model
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `error`                                                                               | [models.RateLimitErrorResponseError](../../models/rate-limit-error-response-error.md) | :heavy_check_mark:                                                                    | N/A                                                                                   |