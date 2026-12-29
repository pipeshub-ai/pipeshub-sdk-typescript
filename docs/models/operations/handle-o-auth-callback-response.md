# HandleOAuthCallbackResponse

The code was exchanged and the connector is signed in (`success` is true).

## Example Usage

```typescript
import { HandleOAuthCallbackResponse } from "@pipeshub-ai/sdk/models/operations";

let value: HandleOAuthCallbackResponse = {
  success: false,
  redirectUrl: "https://pipeshub.mycompany.com/workspace/connectors/c1",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `success`                                                     | *boolean*                                                     | :heavy_check_mark:                                            | Whether tokens were stored and the connector is authenticated |                                                               |
| `redirectUrl`                                                 | *string*                                                      | :heavy_minus_sign:                                            | Where the web app would send the user next                    | https://pipeshub.mycompany.com/workspace/connectors/c1        |