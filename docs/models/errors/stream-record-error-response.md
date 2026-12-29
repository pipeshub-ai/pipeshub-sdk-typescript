# StreamRecordErrorResponse

Error payload returned by the legacy record-stream proxy when the downstream
streaming request fails after route middleware has passed.


## Example Usage

```typescript
import { StreamRecordErrorResponse } from "@pipeshub-ai/sdk/models/errors";

// No examples available for this model
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `error`                                                                                                                                                            | *models.ErrorT*                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                 | Human-readable error message from the gateway or downstream stream service. A failed PDF<br/>conversion answers an object with the message and why it failed instead.<br/> |